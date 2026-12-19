import { useEffect, useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';

function addBox(THREE, parent, size, position, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(...size),
    material
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export default function TempleModel() {
  const { lang } = useLanguage();
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const controlsRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const image = getImage('heroTemple');

  useEffect(() => {
    let disposed = false;
    let animationFrame;
    let renderer;
    let observer;
    let stage;
    let model;
    let camera;
    let onPointerDown;
    let onPointerMove;
    let onPointerUp;
    let onWheel;
    let onKeyDown;
    let onResize;

    const initialize = async () => {
      try {
        const THREE = await import('three');
        if (disposed || !canvasRef.current || !stageRef.current) return;

        renderer = new THREE.WebGLRenderer({
          canvas: canvasRef.current,
          alpha: true,
          antialias: true,
        });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

        stage = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        const initialCameraPosition = new THREE.Vector3(8, 6, 9);
        const lookAt = new THREE.Vector3(0, 1.6, 0);
        camera.position.copy(initialCameraPosition);
        camera.lookAt(lookAt);

        stage.add(new THREE.HemisphereLight(0xfff2d8, 0x66503d, 2.1));
        const sunlight = new THREE.DirectionalLight(0xffe6b9, 3.2);
        sunlight.position.set(-5, 9, 6);
        sunlight.castShadow = true;
        sunlight.shadow.mapSize.set(1024, 1024);
        sunlight.shadow.camera.left = -9;
        sunlight.shadow.camera.right = 9;
        sunlight.shadow.camera.top = 9;
        sunlight.shadow.camera.bottom = -9;
        stage.add(sunlight);

        const stone = new THREE.MeshStandardMaterial({
          color: 0xb9a382,
          roughness: 0.92,
        });
        const lightStone = new THREE.MeshStandardMaterial({
          color: 0xd7c3a0,
          roughness: 0.88,
        });
        const shadowStone = new THREE.MeshStandardMaterial({
          color: 0x806c54,
          roughness: 0.95,
        });
        const gold = new THREE.MeshStandardMaterial({
          color: 0xb9954b,
          metalness: 0.38,
          roughness: 0.55,
        });

        model = new THREE.Group();
        stage.add(model);

        const ground = new THREE.Mesh(
          new THREE.PlaneGeometry(24, 24),
          new THREE.MeshStandardMaterial({
            color: 0xd9c5a3,
            roughness: 1,
          })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.22;
        ground.receiveShadow = true;
        model.add(ground);

        addBox(THREE, model, [5.7, 0.42, 4.6], [0, 0, 0], shadowStone);
        addBox(THREE, model, [5.35, 0.18, 4.25], [0, 0.3, 0], lightStone);
        addBox(THREE, model, [3.7, 1.35, 2.8], [0, 1.05, 0], stone);
        addBox(THREE, model, [4.1, 0.18, 3.2], [0, 1.8, 0], lightStone);

        for (let index = 0; index < 5; index += 1) {
          const width = 3.7 - index * 0.52;
          const height = 0.3;
          const y = 2.02 + index * 0.34;
          const tier = new THREE.Mesh(
            new THREE.CylinderGeometry(
              width * 0.31,
              width * 0.5,
              height,
              4,
              1
            ),
            index % 2 === 0 ? lightStone : stone
          );
          tier.rotation.y = Math.PI / 4;
          tier.position.set(0, y, -0.42);
          tier.castShadow = true;
          tier.receiveShadow = true;
          model.add(tier);

          addBox(
            THREE,
            model,
            [width * 0.83, 0.055, width * 0.83],
            [0, y - height / 2 - 0.035, -0.42],
            gold
          );
        }

        const finial = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 16, 12),
          gold
        );
        finial.position.set(0, 3.92, -0.42);
        finial.castShadow = true;
        model.add(finial);

        for (const x of [-1.25, 1.25]) {
          for (const z of [-0.78, 0.78]) {
            addBox(THREE, model, [0.24, 1.22, 0.24], [x, 1.1, z], lightStone);
            addBox(THREE, model, [0.4, 0.14, 0.4], [x, 1.76, z], gold);
          }
        }

        for (let index = 0; index < 5; index += 1) {
          addBox(
            THREE,
            model,
            [2.4 - index * 0.16, 0.16, 0.45],
            [0, 0.02 + index * 0.16, 2.7 - index * 0.43],
            index % 2 === 0 ? stone : lightStone
          );
        }

        const resize = () => {
          if (!stageRef.current || !renderer || !camera) return;
          const { width, height } = stageRef.current.getBoundingClientRect();
          if (width === 0 || height === 0) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.render(stage, camera);
        };

        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        let previousFrameTime = 0;
        const animate = (time) => {
          if (!renderer || !stage || !camera) return;
          if (time - previousFrameTime >= 1000 / 30) {
            previousFrameTime = time;
            model.rotation.y += 0.0007;
            renderer.render(stage, camera);
          }
          animationFrame = window.requestAnimationFrame(animate);
        };

        const rotate = (amount) => {
          model.rotation.y += amount;
          renderer.render(stage, camera);
        };
        const reset = () => {
          model.rotation.set(0, 0, 0);
          camera.position.copy(initialCameraPosition);
          camera.lookAt(lookAt);
          renderer.render(stage, camera);
        };
        controlsRef.current = { rotate, reset };

        let pointerX = null;
        onPointerDown = (event) => {
          pointerX = event.clientX;
          canvasRef.current?.setPointerCapture(event.pointerId);
        };
        onPointerMove = (event) => {
          if (pointerX === null) return;
          rotate((event.clientX - pointerX) * 0.008);
          pointerX = event.clientX;
        };
        onPointerUp = () => {
          pointerX = null;
        };
        onWheel = (event) => {
          event.preventDefault();
          camera.position.multiplyScalar(event.deltaY > 0 ? 1.06 : 0.94);
          camera.position.clampLength(6.5, 16);
          camera.lookAt(lookAt);
          renderer.render(stage, camera);
        };
        onKeyDown = (event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            rotate(-0.15);
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            rotate(0.15);
          }
          if (event.key === 'Home') {
            event.preventDefault();
            reset();
          }
        };

        canvasRef.current.addEventListener('pointerdown', onPointerDown);
        canvasRef.current.addEventListener('pointermove', onPointerMove);
        canvasRef.current.addEventListener('pointerup', onPointerUp);
        canvasRef.current.addEventListener('pointercancel', onPointerUp);
        canvasRef.current.addEventListener('wheel', onWheel, { passive: false });
        canvasRef.current.addEventListener('keydown', onKeyDown);

        resize();
        if ('ResizeObserver' in window) {
          observer = new ResizeObserver(resize);
          observer.observe(stageRef.current);
        } else {
          onResize = resize;
          window.addEventListener('resize', onResize);
        }
        setStatus('ready');
        if (prefersReducedMotion) {
          renderer.render(stage, camera);
        } else {
          animationFrame = window.requestAnimationFrame(animate);
        }
      } catch (error) {
        console.error('Unable to render the illustrative temple model.', error);
        if (!disposed) setStatus('unavailable');
      }
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            initialize();
          }
        },
        { rootMargin: '160px' }
      );
      if (stageRef.current) observer.observe(stageRef.current);
    } else {
      initialize();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      window.cancelAnimationFrame(animationFrame);
      if (onResize) window.removeEventListener('resize', onResize);
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        canvas.removeEventListener('wheel', onWheel);
        canvas.removeEventListener('keydown', onKeyDown);
      }
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      }
      stage?.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material?.dispose();
        }
      });
      controlsRef.current = null;
    };
  }, []);

  const title = lang === 'ta' ? 'விளக்க 3D கோயில் மாதிரி' : 'Illustrative 3D temple model';

  return (
    <div className="overflow-hidden border border-[#B9954B]/65 bg-[#D9C5A3]/40 shadow-lg">
      <div
        ref={stageRef}
        className="relative min-h-[340px] overflow-hidden sm:min-h-[480px]"
      >
        <img
          src={image.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={title}
          aria-describedby="temple-model-instructions"
          tabIndex={0}
          className={`absolute inset-0 h-full w-full touch-none transition-opacity ${
            status === 'unavailable' ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#382820]/25 to-transparent" />
        <div className="absolute left-4 top-4 border border-[#B9954B]/80 bg-[#F5F0E5]/90 px-3 py-1.5 text-xs font-semibold text-[#382820] backdrop-blur-sm">
          {lang === 'ta' ? 'கருத்தியல் காட்சி · அளவீட்டு வரைபடம் அல்ல' : 'Conceptual study · not a measured survey'}
        </div>
        {status === 'unavailable' && (
          <div
            role="status"
            className="absolute inset-x-4 bottom-4 border border-[#B9954B]/70 bg-[#F5F0E5]/95 p-3 text-sm text-[#382820]"
          >
            {lang === 'ta'
              ? 'இந்தச் சாதனத்தில் 3D காட்சி கிடைக்கவில்லை. கீழுள்ள கட்டிடக்கலைப் படங்களையும் விளக்கங்களையும் தொடர்ந்து ஆராயலாம்.'
              : 'The 3D view is unavailable on this device. Continue exploring the architectural photographs and notes below.'}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4 border-t border-[#B9954B]/55 bg-[#F5F0E5] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p id="temple-model-instructions" className="max-w-2xl text-sm leading-relaxed text-[#382820]/85">
          {lang === 'ta'
            ? 'சுட்டி அல்லது தொடுதிரையால் இழுத்து மாதிரியைச் சுழற்றவும். விசைப்பலகையில் இடது / வலது அம்புகளைப் பயன்படுத்தலாம்; Home விசை தொடக்கக் காட்சிக்குத் திருப்பும்.'
            : 'Drag to rotate, use the scroll wheel to zoom, or focus the model and press the left/right arrows. Home resets the view.'}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => controlsRef.current?.rotate(-0.35)}
            disabled={status !== 'ready'}
            aria-label={lang === 'ta' ? 'இடப்புறம் சுழற்று' : 'Rotate left'}
            className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#F5F0E5] px-3 py-2 text-sm font-medium text-[#382820] hover:bg-[#D9C5A3]/45 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{lang === 'ta' ? 'இடப்புறம்' : 'Left'}</span>
          </button>
          <button
            type="button"
            onClick={() => controlsRef.current?.rotate(0.35)}
            disabled={status !== 'ready'}
            aria-label={lang === 'ta' ? 'வலப்புறம் சுழற்று' : 'Rotate right'}
            className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#F5F0E5] px-3 py-2 text-sm font-medium text-[#382820] hover:bg-[#D9C5A3]/45 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{lang === 'ta' ? 'வலப்புறம்' : 'Right'}</span>
          </button>
          <button
            type="button"
            onClick={() => controlsRef.current?.reset()}
            disabled={status !== 'ready'}
            className="border border-[#702B27] bg-[#702B27] px-4 py-2 text-sm font-semibold text-[#F5F0E5] hover:bg-[#382820] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {lang === 'ta' ? 'மீட்டமை' : 'Reset'}
          </button>
        </div>
      </div>
    </div>
  );
}
