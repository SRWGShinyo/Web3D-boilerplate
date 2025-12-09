import './style.css'
import { AmbientLight, AnimationMixer, BoxGeometry, Clock, Color, DirectionalLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer } from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import { GLTFLoader } from 'three/examples/jsm/Addons.js'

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
scene.add(new AmbientLight(0xffffff, 0.8))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.y = 2
camera.position.z = -3
scene.add(camera)

// Textures
const mat = new MeshStandardMaterial({color: 0xff00ff, wireframe: true})

// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)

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
let duck : any = null
const finalAdd = (modelUrl: string, scale: Vector3 = new Vector3(1, 1, 1)) => {
   gltfLoader.load(modelUrl,
    (gltf) => {
      gltf.scene.scale.copy(scale)
      console.log(gltf.scene)
      duck = gltf.scene
      scene.add(gltf.scene)
    }
   )
}
finalAdd(DuckString)

// Raycaster
const raycaster = new Raycaster()
let mouse : Vector2 = new Vector2()

window.addEventListener('mousemove', (event) => {
  mouse.x = event.clientX / sizes.width * 2 - 1
  mouse.y = - (event.clientY / sizes.height) * 2 + 1
})

const checkIntersectFromMouse = () => {
  raycaster.setFromCamera(mouse, camera)
  if (duck){
    const intersects = raycaster.intersectObject(duck)
    if (intersects.length)
      duck.scale.set(1.2, 1.2, 1.2)
    else
      duck.scale.set(1, 1, 1)
  }
}

let tempCarFlemme = null
const checkIntersectFromPoint = () => {
  if (duck == null)
    return


  if (duck){
      duck.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 1.5
  }

  const rayOrigin = new Vector3(0, 0, -1)
  const rayDirection = new Vector3()
  rayDirection.subVectors(duck.position, rayOrigin).normalize()

  raycaster.set(rayOrigin, rayDirection)
  const objectsToTest = [duck]
  const intersects = raycaster.intersectObjects(objectsToTest)

  if (tempCarFlemme){
    tempCarFlemme.object.material.color.set('#ffffff')
  }

  for(const intersect of intersects){
    intersect.object.material.color.set('#00ff00')
    tempCarFlemme = intersect
  }
}

const clock = new Clock()
const update = () => {
  renderer.render(scene, camera)
  window.requestAnimationFrame(update)


  //checkIntersectFromMouse()
  //checkIntersectFromPoint()
}

update()