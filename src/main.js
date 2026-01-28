import * as THREE from "three"
import gsap from "gsap"
import Lenis from "@studio-freight/lenis"
import ScrollTrigger from "gsap/ScrollTrigger"
gsap.registerPlugin(ScrollTrigger)

// --- Smooth scroll ---
const lenis = new Lenis()
function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// --- Scene setup ---
const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
  35,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)
camera.position.z = 5

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#webgl"),
  alpha: true,
  antialias: true
})
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// --- Geometry (placeholder product) ---
const geometry = new THREE.TorusGeometry(1, 0.4, 32, 100)
const material = new THREE.MeshStandardMaterial({
  color: 0x4fd1c5,
  roughness: 0.3,
  metalness: 0.8
})

const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// --- Light ---
const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(2, 2, 5)
scene.add(light)

// --- Scroll-based rotation ---
gsap.to(mesh.rotation, {
  y: Math.PI * 2,
  scrollTrigger: {
    trigger: ".content",
    start: "top bottom",
    end: "top top",
    scrub: true
  }
})

// --- Cursor-based rotation ---
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 0.5
  const y = -(e.clientY / window.innerHeight - 0.5) * 0.5

  gsap.to(mesh.rotation, {
    x: y,
    y: x,
    duration: 0.5
  })
})

// --- Animate ---
function animate() {
  mesh.rotation.y += 0.003
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
animate()

// --- Resize ---
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})