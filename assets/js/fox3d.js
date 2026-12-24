import * as THREE from 'three';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

const stage = document.getElementById('fox-stage');
const canvas = document.getElementById('fox-canvas');
const loading = document.getElementById('fox-loading');

if (stage && canvas) {
  let reducedMotion = document.documentElement.dataset.effects === 'off';
  const compact = window.matchMedia('(max-width: 700px)').matches;

  window.addEventListener('nightfox:effectschange', (event) => {
    reducedMotion = !event.detail?.enabled;
  });
  let lowPowerMode = document.documentElement.dataset.performance === 'low';
  window.addEventListener('nightfox:performancechange', (event) => {
    lowPowerMode = Boolean(event.detail?.lowPower);
    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPowerMode ? 0.85 : (compact ? 1.25 : 1.6)));
      resize();
    }
  });

  const MODEL_URL = new URL('../models/nightfox-fox.glb', import.meta.url).href + '?v=2.4';

  let renderer;
  let scene;
  let camera;
  let foxRoot;
  let model;
  let mixer;
  let raf = 0;
  let isVisible = true;
  let isDragging = false;
  let pointerX = 0;
  let pointerY = 0;
  let lastPointerX = 0;
  let userRotation = 0;
  let currentRotation = 0;
  const clock = new THREE.Clock();

  let loadingMessage = '';
  function setLoading(message) {
    loadingMessage = message;
    if (!loading) return;
    const en = document.documentElement.lang === 'en';
    let visibleMessage = message;
    if (en) {
      visibleMessage = visibleMessage
        .replace('NightFox hazırlanıyor…', 'Preparing NightFox…')
        .replace('NightFox hazır', 'NightFox is ready')
        .replace('3D model yüklenemedi · logo gösteriliyor', 'Could not load the 3D model · showing logo');
    }
    loading.textContent = visibleMessage;
  }
  window.addEventListener('nightfox:languagechange', () => setLoading(loadingMessage));

  function createRenderer() {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !compact,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPowerMode ? 0.85 : (compact ? 1.25 : 1.6)));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;
  }

  function createScene() {
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#0b0614', 0.035);

    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(3.9, 2.05, 4.6);
    camera.lookAt(0, 1.02, 0);

    scene.add(new THREE.HemisphereLight('#eadbff', '#241033', 2.0));

    const key = new THREE.DirectionalLight('#f7eaff', 3.0);
    key.position.set(3.5, 5.5, 4.5);
    scene.add(key);

    const violet = new THREE.PointLight('#9d42ff', 34, 11);
    violet.position.set(-2.8, 2.1, -1.8);
    scene.add(violet);

    const pink = new THREE.PointLight('#ff58c8', 22, 9);
    pink.position.set(2.4, 1.3, 2.8);
    scene.add(pink);

    const front = new THREE.PointLight('#f0dfff', 12, 9);
    front.position.set(1.0, 2.7, 5.0);
    scene.add(front);

    // Subtle floor glow, without loading the large Blender studio plane.
    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(1.8, 64),
      new THREE.MeshBasicMaterial({
        color: '#8e36d8',
        transparent: true,
        opacity: 0.10,
        depthWrite: false
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.012, 0);
    glow.scale.set(1.25, 0.52, 1);
    scene.add(glow);

    foxRoot = new THREE.Group();
    scene.add(foxRoot);
  }

  function prepareModel(gltf) {
    model = gltf.scene;

    // The exported GLB contains a 60x60 Blender studio floor. The website
    // already has its own purple atmosphere, so hide that plane here.
    const unwantedObjects = [];
    model.traverse((object) => {
      const name = (object.name || '').toLowerCase();
      if (name.includes('studio floor') || name === 'plane') {
        unwantedObjects.push(object);
        return;
      }

      if (object.isMesh) {
        object.frustumCulled = true;
        object.castShadow = false;
        object.receiveShadow = false;
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            // Keep Blender vertex colors intact; they carry the purple fur gradients.
            material.needsUpdate = true;
          });
        }
      }
    });
    unwantedObjects.forEach((object) => object.parent?.remove(object));

    // Center the fox and place its paws at the website's virtual ground level.
    const bounds = new THREE.Box3().setFromObject(model);
    if (bounds.isEmpty()) throw new Error('GLB model has no visible geometry.');
    const center = bounds.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -bounds.min.y, -center.z);
    foxRoot.add(model);

    // The GLB has one tail animation and six eye-part animation clips.
    // Playing every clip together keeps tail wagging and blinking synchronized.
    if (gltf.animations && gltf.animations.length) {
      mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach((clip) => {
        const action = mixer.clipAction(clip);
        action.setLoop(THREE.LoopRepeat, Infinity);
        action.clampWhenFinished = false;
        action.play();
      });
    }

    stage.classList.remove('fallback');
    stage.classList.add('ready');
    stage.dataset.model = 'loaded';
    setLoading('NightFox hazır');
    window.dispatchEvent(new CustomEvent('nightfox:foxready'));
    window.setTimeout(() => {
      if (loading) loading.setAttribute('aria-hidden', 'true');
    }, 600);
  }

  function resize() {
    if (!renderer || !camera) return;
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function animate() {
    raf = window.requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    if (!isVisible || document.hidden || !renderer || !model) return;

    const elapsed = clock.elapsedTime;
    if (!reducedMotion) {
      if (mixer) mixer.update(delta);

      // Gentle idle movement; the tail and blinking come from Blender clips.
      foxRoot.position.y = Math.sin(elapsed * 1.15) * 0.025;
      const pointerTurn = pointerX * 0.075;
      const idleTurn = isDragging ? 0 : Math.sin(elapsed * 0.32) * 0.025;
      const targetRotation = userRotation + pointerTurn + idleTurn;
      currentRotation += (targetRotation - currentRotation) * 0.055;
      foxRoot.rotation.y = currentRotation;
      foxRoot.rotation.x += ((-pointerY * 0.018) - foxRoot.rotation.x) * 0.045;
    } else {
      foxRoot.position.y = 0;
      foxRoot.rotation.x = 0;
    }

    renderer.render(scene, camera);
  }

  function showFallback(error) {
    console.error('NightFox GLB could not be loaded:', error);
    stage.classList.add('fallback');
    stage.classList.remove('ready');
    stage.dataset.model = 'fallback';
    setLoading('3D model yüklenemedi · logo gösteriliyor');
  }

  function attachInteractions() {
    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      if (isDragging) {
        userRotation += (event.clientX - lastPointerX) * 0.008;
        lastPointerX = event.clientX;
      }
    });

    stage.addEventListener('pointerdown', (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      isDragging = true;
      lastPointerX = event.clientX;
      stage.classList.add('is-dragging');
      if (stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
    });

    const stopDragging = () => {
      isDragging = false;
      stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', stopDragging);
    stage.addEventListener('pointercancel', stopDragging);
    stage.addEventListener('lostpointercapture', stopDragging);
    stage.addEventListener('pointerleave', () => {
      if (!isDragging) {
        pointerX = 0;
        pointerY = 0;
      }
    });
  }

  try {
    createRenderer();
    createScene();
    attachInteractions();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      observer.observe(stage);
    }

    const loader = new GLTFLoader();
    setLoading('NightFox hazırlanıyor… 0%');
    loader.load(
      MODEL_URL,
      (gltf) => {
        try {
          prepareModel(gltf);
          resize();
          animate();
        } catch (error) {
          showFallback(error);
        }
      },
      (event) => {
        if (event.lengthComputable && event.total > 0) {
          const percent = Math.round((event.loaded / event.total) * 100);
          setLoading(`NightFox hazırlanıyor… ${percent}%`);
        } else {
          setLoading('NightFox hazırlanıyor…');
        }
      },
      showFallback
    );

    window.addEventListener('pagehide', () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      renderer?.dispose();
      mixer?.stopAllAction();
    }, { once: true });
  } catch (error) {
    showFallback(error);
  }
}
