import './style.css'
import { AmbientLight, BoxGeometry, Mesh, MeshBasicMaterial, MeshNormalMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, WebGLRenderer } from 'three'

const sizes = {
  width: 800,
  height: 600
}

// Scene
const scene: Scene = new Scene()

// Cube
const geometry = new BoxGeometry(1,1,1)
const material = new MeshBasicMaterial({color: 0xff0000})
const cube = new Mesh(geometry, material)
scene.add(cube)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.z = 2
scene.add(camera)

// Renderer
const canvas : any  = document.querySelector('canvas.webgl')
const renderer = new WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)