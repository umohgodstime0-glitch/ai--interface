// 3D Model Page
let scene, camera, renderer, cube;

export function render() {
    return `
        <h2 class="text-3xl font-bold mb-6 neon-glow">3D Demonstration</h2>
        <div class="text-center mb-6">
            <div id="3d-container" class="w-full h-96 bg-gray-800 rounded-lg mb-4"></div>
            <button id="explain-btn" class="px-4 py-2 bg-blue-500 rounded-lg neon-glow hover:bg-blue-600 transition-colors">Explain this Object</button>
            <div id="explanation" class="mt-4 p-4 bg-gray-700 rounded-lg text-left">
                <p class="text-gray-400">Click "Explain this Object" to learn about the 3D model.</p>
            </div>
        </div>
    `;
}

export function init() {
    const container = document.getElementById('3d-container');
    const explainBtn = document.getElementById('explain-btn');
    const explanationEl = document.getElementById('explanation');

    // Initialize Three.js scene
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x1a1a2e);
    container.appendChild(renderer.domElement);

    // Create a cube
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true });
    cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    camera.position.z = 5;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    explainBtn.addEventListener('click', () => {
        explanationEl.innerHTML = `
            <h3 class="font-bold mb-2">About this 3D Object:</h3>
            <p class="mb-2">This is a rotating cube, a fundamental 3D shape in geometry.</p>
            <ul class="list-disc list-inside space-y-1">
                <li>It has 6 faces, all squares</li>
                <li>Each face is perpendicular to the others</li>
                <li>The volume is calculated as side³</li>
                <li>It's rotating on both X and Y axes</li>
            </ul>
            <p class="mt-2 text-sm text-gray-400">In education, 3D models help visualize complex concepts in math, physics, and engineering.</p>
        `;
    });
}
