"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function GlobeBackground() {

  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )

    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    })

    renderer.setSize(window.innerWidth, window.innerHeight)

    mountRef.current?.appendChild(renderer.domElement)

    const textureLoader = new THREE.TextureLoader()

    const earthTexture = textureLoader.load(
      "https://threejs.org/examples/textures/land_ocean_ice_cloud_2048.jpg"
    )

    const geometry = new THREE.SphereGeometry(1, 64, 64)

    const material = new THREE.MeshStandardMaterial({
      map: earthTexture
    })

    const earth = new THREE.Mesh(geometry, material)

    scene.add(earth)

    const light = new THREE.DirectionalLight(0xffffff, 1)
    light.position.set(5, 3, 5)

    scene.add(light)

    const ambient = new THREE.AmbientLight(0x404040)

    scene.add(ambient)

    const animate = () => {

      requestAnimationFrame(animate)

      earth.rotation.y += 0.0015

      renderer.render(scene, camera)

    }

    animate()

  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1
      }}
    />
  )
}