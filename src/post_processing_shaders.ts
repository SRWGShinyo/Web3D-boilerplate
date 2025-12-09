//@ts-nocheck

import './style.css'
import { AdditiveBlending, AmbientLight, BoxGeometry, Clock, Color, DirectionalLight, DoubleSide, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, ShaderMaterial, Uniform, Vector2, Vector3, WebGLRenderer } from 'three'
import { DotScreenPass, EffectComposer, GlitchPass, OrbitControls, RenderPass, ShaderPass } from 'three/examples/jsm/Addons.js'
import { GLTFLoader } from 'three/examples/jsm/Addons.js'
import holographicVertexShader from './shaders/holographic/vertex.glsl'
import holographicFragmentShader from './shaders/holographic/fragment.glsl'

import bloomVertexShader from './shaders/bloom/vertex.glsl'
import bloomFragmentShader from './shaders/bloom/fragment.glsl'

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}

// Scene
const scene: Scene = new Scene()

// Lights
const light = new DirectionalLight(0xffffff,1);
light.position.set(3,5,2)
scene.add(light)
scene.add(new AmbientLight(0xffffff, 0.7))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.y = 2
camera.position.z = 2
scene.add(camera)

// Textures
const mat = new MeshStandardMaterial({color: 0xffff00, emissive: 0xffffff, emissiveIntensity: 5})

// install vite-plugin-glsl for it to work
// in vite config -> add the glsl() plugin
/*const shaderHoloMat = new ShaderMaterial({
    vertexShader: holographicVertexShader,
    fragmentShader: holographicFragmentShader,
    uniforms:
    {
        uTime: new Uniform(0),
        uColor: new Uniform(new Color('#70c1ff')),
    },
    transparent: true,
    side: DoubleSide,
    depthWrite: false,
    blending: AdditiveBlending
})*/

// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)
scene.background = new Color(0x000000)

// resize
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height)
})

// Controls
 const orbitControls = new OrbitControls(camera, canvas)

// Loaders and Models
const gltfLoader = new GLTFLoader()
const DuckString = '/models/Duck/glTF/Duck.gltf'
const finalAdd = (modelUrl: string, scale: Vector3 = new Vector3(1, 1, 1)) => {
   gltfLoader.load(modelUrl,
    (gltf) => {
      gltf.scene.scale.copy(scale)
      console.log(gltf.scene)
      scene.add(gltf.scene)
    }
   )
}
finalAdd(DuckString)

// Composer
// --- Effect composer ---
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const dotScreenPass = new DotScreenPass()
const glitchPass = new GlitchPass()
glitchPass.goWild = false

//composer.addPass(dotScreenPass)
//composer.addPass(glitchPass)

// Cube
//const cub = new Mesh(geometry, shaderHoloMat)
//scene.add(cub)

const update = () => {
  renderer.render(scene, camera)
  window.requestAnimationFrame(update)
  composer.render()
}

update()