import './style.css'
import { AmbientLight, AnimationMixer, BoxGeometry, Clock, Color, DirectionalLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three'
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
scene.add(new AmbientLight(0xffffff, 0.2))

// Cube
const geometry = new BoxGeometry(1,1,1)

// Camera
const camera = new PerspectiveCamera(100, sizes.width / sizes.height, 0.1, 1000)
camera.position.y = 2
camera.position.z = 4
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
scene.background = new Color(0xfff0da)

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
const HelmetString = '/models/FlightHelmet/glTF/FlightHelmet.gltf'
const FoxString = '/models/Fox/glTF/Fox.gltf'

const basicDebugging = () => {
  gltfLoader.load('/models/Duck/glTF/Duck.gltf',
    (gltf) => {
      console.log('success ')
      console.log(gltf)
    },
    (progress) => {
      console.log('progress ')
      console.log(progress)
    },
    (error) => {
      console.log('error ')
      console.log(error)
    }
  )
}
const basicAdd = (modelUrl: string) => {
   gltfLoader.load(modelUrl,
    (gltf) => {
      scene.add(gltf.scene.children[0])
    }
   )
}
//basicAdd(DuckString)
//basicAdd(HelmetString)
const loopAdd = (modelUrl: string) => {
   gltfLoader.load(modelUrl,
    (gltf) => {
      for(const child of gltf.scene.children){
        scene.add(child)
      }
    }
   )
}
//loopAdd(HelmetString)
const finalAdd = (modelUrl: string, scale: Vector3 = new Vector3(1, 1, 1)) => {
   gltfLoader.load(modelUrl,
    (gltf) => {
      gltf.scene.scale.copy(scale)
      console.log(gltf.scene)
      scene.add(gltf.scene)
    }
   )
}
//finalAdd(DuckString)

// Animation
let mixer : AnimationMixer
const animationAdd = (modelUrl: string, scale: Vector3 = new Vector3(1, 1, 1)) => {
  gltfLoader.load(modelUrl,
    (gltf) => {
      gltf.scene.scale.copy(scale)
      mixer = new AnimationMixer(gltf.scene)
      const action = mixer.clipAction(gltf.animations[2])
      scene.add(gltf.scene)
      action.play()
    }
  )
}

animationAdd(FoxString, new Vector3(0.025, 0.025, 0.025))

const clock = new Clock()
const update = () => {
  renderer.render(scene, camera)
  window.requestAnimationFrame(update)

  if (mixer){
    mixer.update(clock.getDelta())
  }
}

update()