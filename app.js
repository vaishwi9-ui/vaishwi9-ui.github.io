// import * as THREE from '...'; // Removed for better local compatibility
// THREE is now available globally from the script tag in index.html

// --- Three.js Background (Unchanged) ---
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xffdde1, 0.002);
    scene.background = new THREE.Color(0xffdde1);
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    const heartShape = new THREE.Shape();
    const x = 0, y = 0;
    heartShape.moveTo(x + 0.5, y + 0.5);
    heartShape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    heartShape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    heartShape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    heartShape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    heartShape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y);
    heartShape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);
    const geometry = new THREE.ExtrudeGeometry(heartShape, { depth: 0.2, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 });
    geometry.center();
    const particles = [];
    const particleCount = 60;
    const material = new THREE.MeshPhongMaterial({ color: 0xff4d6d, specular: 0xffffff, shininess: 50, opacity: 0.8, transparent: true, side: THREE.DoubleSide });
    for (let i = 0; i < particleCount; i++) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.x = (Math.random() - 0.5) * 60;
        mesh.position.y = (Math.random() - 0.5) * 60;
        mesh.position.z = (Math.random() - 0.5) * 40 - 10;
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;
        const scale = Math.random() * 0.8 + 0.4;
        mesh.scale.set(scale, scale, scale);
        mesh.userData = { velocity: new THREE.Vector3((Math.random() - 0.5) * 0.05, (Math.random() * 0.05) + 0.02, (Math.random() - 0.5) * 0.05), rotSpeed: { x: (Math.random() - 0.5) * 0.02, y: (Math.random() - 0.5) * 0.02 } };
        scene.add(mesh);
        particles.push(mesh);
    }
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    const pointLight2 = new THREE.PointLight(0xff9a9e, 0.8);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.01;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.01;
    });
    const animate = () => {
        requestAnimationFrame(animate);
        particles.forEach(p => {
            p.position.add(p.userData.velocity);
            p.rotation.x += p.userData.rotSpeed.x;
            p.rotation.y += p.userData.rotSpeed.y;
            p.position.x += (mouseX - p.position.x) * 0.001;
            p.position.y += (-mouseY - p.position.y) * 0.001;
            if (p.position.y > 35) {
                p.position.y = -35;
                p.position.x = (Math.random() - 0.5) * 60;
            }
        });
        camera.position.x += (mouseX - camera.position.x) * 0.02;
        camera.position.y += (-mouseY - camera.position.y) * 0.02;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
    };
    animate();
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// --- Logic ---
document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();

    const yesBtn = document.querySelector('.yes');
    const noBtn = document.querySelector('.no');
    const card = document.querySelector('.card');
    const celebration = document.getElementById('celebration');
    let noClickCount = 0;

    // --- Yes Button Logic ---
    yesBtn.addEventListener('click', () => {
        // Hide card
        card.classList.add('hidden');

        // Show celebration
        celebration.style.display = 'flex'; // Ensure it's display flex before fading in
        // Small timeout to allow display change to render before opacity transition
        setTimeout(() => {
            celebration.classList.add('show');
        }, 10);

        // Start Balloons
        startBalloons();
    });

    // --- No Button Logic ---
    // Note: removed mouseover "run away" to implement the "click progression" logic
    noBtn.addEventListener('click', () => {
        noClickCount++;

        if (noClickCount === 1) {
            noBtn.innerText = "Are you sure?";
            noBtn.style.transform = "scale(1.2)";
        } else if (noClickCount === 2) {
            noBtn.innerText = "Are bhai maan ja";
            noBtn.style.transform = "scale(1.4)";
        } else if (noClickCount === 3) {
            noBtn.innerText = "Dekh panga mat le maan ja";
            noBtn.style.transform = "scale(1.6)";
        } else if (noClickCount >= 4) {
            alert("Okay lets try this again");
            location.reload();
        }
    });

    // Reset transform on hover exit if we want, but keeping it scaled shows persistence
    // So we don't add a mouseout listener that resets scale.
});

function startBalloons() {
    const celebrationContainer = document.getElementById('celebration');
    const colors = ['#ff4d6d', '#ff8fa3', '#ffc2d1', '#ffffff', '#ff99ac'];

    // Create balloons periodically
    setInterval(() => {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');

        // Randomize
        const randomLeft = Math.random() * 100; // 0 to 100vw
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomSpeed = Math.random() * 2 + 4; // 4 to 6s
        const randomScale = Math.random() * 0.5 + 0.8; // 0.8 to 1.3

        balloon.style.left = `${randomLeft}vw`;
        balloon.style.backgroundColor = randomColor;
        balloon.style.animationDuration = `${randomSpeed}s`;
        balloon.style.transform = `scale(${randomScale})`;

        celebrationContainer.appendChild(balloon);

        // Cleanup
        setTimeout(() => {
            balloon.remove();
        }, randomSpeed * 1000);
    }, 300);
}
