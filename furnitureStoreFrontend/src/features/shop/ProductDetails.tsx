import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import type { Product } from '../../app/models/product';

/* ---------------- MOCK COLORS ---------------- */
const COLORS = [
  { name: 'Black', value: '#222' },
  { name: 'White', value: '#fff' },
  { name: 'Brown', value: '#8B5C2A' },
  { name: 'Gray', value: '#888' },
  { name: 'Blue', value: '#3B82F6' },
];

type ViewMode = 'IMAGE' | 'MODEL_3D';

/* ---------------- CART UTILS ---------------- */
function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}
function setCart(cart: any[]) {
  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-updated'));
}
function addToCartLocal(product: any, quantity: number, color: string) {
  const cart = getCart();
  const existing = cart.find(
    (item: any) => item.id === product.id && item.color === color
  );
  if (existing) existing.quantity += quantity;
  else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.salePrice ?? product.price,
      pictureUrl: product.pictureUrl,
      quantity,
      color,
      productBrand: product.productBrand,
      productType: product.productType,
    });
  }
  setCart(cart);
}

/* ---------------- COMPONENT ---------------- */
export default function ProductDetails() {
  const [products, setProducts] = useState<Product[]>([]);
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  const [viewMode, setViewMode] = useState<ViewMode>('IMAGE');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const threeRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<THREE.Object3D | null>(null);

  /* ---------------- LOAD PRODUCTS ---------------- */
  useEffect(() => {
    fetch('/product.json')
      .then(res => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  /* ---------------- THREE.JS VIEWER ---------------- */
  useEffect(() => {
    if (!product || viewMode !== 'MODEL_3D' || !threeRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);

    const camera = new THREE.PerspectiveCamera(
      45,
      threeRef.current.clientWidth / threeRef.current.clientHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      threeRef.current.clientWidth,
      threeRef.current.clientHeight
    );
    renderer.shadowMap.enabled = true;
    threeRef.current.appendChild(renderer.domElement);

    /* Controls = rotate + zoom + touch */
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 3;
    controls.maxDistance = 25;

    /* Lights */
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    /* Ground shadow */
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(50, 50),
      new THREE.ShadowMaterial({ opacity: 0.2 })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true;
    scene.add(plane);

    /* Load GLB */
    const loader = new GLTFLoader();
    loader.load(
      product.modelPath!,
      gltf => {
        const model = gltf.scene;

        model.traverse((child: any) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        scene.add(model);
        modelRef.current = model;

        /* -------- AUTO-FIT CAMERA -------- */
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs(maxDim / Math.tan(fov / 2));
        cameraZ *= 1.4;

        camera.position.set(center.x, center.y + maxDim * 0.25, cameraZ);
        camera.lookAt(center);
        controls.target.copy(center);
        controls.update();
      },
      undefined,
      err => console.error('GLB load error', err)
    );

    /* Resize */
    const handleResize = () => {
      camera.aspect =
        threeRef.current!.clientWidth / threeRef.current!.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        threeRef.current!.clientWidth,
        threeRef.current!.clientHeight
      );
    };
    window.addEventListener('resize', handleResize);

    /* Animate */
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    /* Cleanup */
    return () => {
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      threeRef.current?.removeChild(renderer.domElement);
    };
  }, [viewMode, product]);

  if (!product) return <div>Product not found</div>;

  const has3D = product.viewerType === '3D' && product.modelPath;

  const handleAddToCart = () => {
    addToCartLocal(product, quantity, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-4">
      <div className="flex flex-col md:flex-row gap-10">

        {/* ---------- LEFT VIEWER ---------- */}
        <div className="flex-1 bg-gray-100 p-6 rounded-lg">
          <div className="h-80 bg-white rounded shadow mb-4">
            {viewMode === 'MODEL_3D' && has3D ? (
              <div ref={threeRef} className="w-full h-full" />
            ) : (
              <img
                src={product.pictureUrl}
                className="w-full h-full object-contain"
              />
            )}
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setViewMode('IMAGE')}
              className={`border px-4 py-2 ${
                viewMode === 'IMAGE' ? 'bg-black text-white' : ''
              }`}
            >
              Photo
            </button>

            {has3D && (
              <button
                onClick={() => setViewMode('MODEL_3D')}
                className={`border px-4 py-2 ${
                  viewMode === 'MODEL_3D' ? 'bg-black text-white' : ''
                }`}
              >
                3D View
              </button>
            )}
          </div>
        </div>

        {/* ---------- RIGHT DETAILS ---------- */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex gap-3 items-center mb-6">
            <span className="text-2xl font-bold">
              ₹{(product.salePrice ?? product.price).toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="line-through text-gray-400">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* COLORS */}
          <div className="mb-6">
            <div className="font-medium mb-2">Choose Color</div>
            <div className="flex gap-3">
              {COLORS.map(c => (
                <button
                  key={c.value}
                  style={{ backgroundColor: c.value }}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectedColor === c.value
                      ? 'border-black'
                      : 'border-gray-300'
                  }`}
                  onClick={() => setSelectedColor(c.value)}
                />
              ))}
            </div>
          </div>

          {/* QUANTITY */}
          <div className="mb-6 flex gap-4 items-center">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 ${
              added ? 'bg-green-600' : 'bg-black'
            } text-white`}
          >
            {added ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
