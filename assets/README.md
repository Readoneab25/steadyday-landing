# 3D model

Add your binary glTF model at assets/product.glb. The GLTFLoader in js/scene.js loads it automatically. Use glTF 2.0, apply transforms, centre the model origin, and keep textures embedded where possible. If this file is absent or fails to load, the site uses a procedural phone placeholder. If the GLB includes animation clips, the first implementation drives the mixer time from the same scroll progress.
