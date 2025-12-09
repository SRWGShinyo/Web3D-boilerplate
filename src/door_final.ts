import './style.css'
import { AmbientLight, BoxGeometry, Clock, DirectionalLight, LoadingManager, Mesh, MeshBasicMaterial, MeshNormalMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, Texture, WebGLRenderer } from 'three'
import { TextureLoader } from 'three'

const sizes = {
  width: 800,
  height: 600
}

// Scene
const scene: Scene = new Scene()

// Lights
const light = new DirectionalLight(0xffffff,1);
light.position.set(3,5,2)
scene.add(light)
scene.add(new AmbientLight(0xffffff, 0.2))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.z = 1
scene.add(camera)

// Textures

const loadingManager = new LoadingManager(() => {
  console.log("All textures loaded !")
})
const loader = new TextureLoader(loadingManager);

const baseColor =  await loader.loadAsync("/textures/door/color.jpg")
const roughness = await loader.loadAsync("/textures/door/roughness.jpg")
const alpha = await loader.loadAsync("/textures/door/alpha.jpg")
const ao = await loader.loadAsync("/textures/door/ambientOcclusion.jpg")
const height = await loader.loadAsync("/textures/door/height.jpg")
const metalness = await loader.loadAsync("/textures/door/metalness.jpg")
const normal = await loader.loadAsync("/textures/door/normal.jpg")

const mat = new MeshStandardMaterial({
  map: baseColor,
  aoMap: ao,
  alphaMap: alpha,
  transparent: true,
  roughnessMap: roughness,
  metalnessMap: metalness,
  normalMap: normal,
  displacementMap: height
})


// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)


const cube = new Mesh(geometry, mat)
scene.add(cube)

const update = () => {
  renderer.render(scene, camera)

  window.requestAnimationFrame(update)
}

update()

