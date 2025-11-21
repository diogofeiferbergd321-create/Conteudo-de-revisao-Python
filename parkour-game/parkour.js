// ==================== CENA ====================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(0,2,5);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// ==================== LUZ ====================
const light = new THREE.DirectionalLight(0xffffff,1);
light.position.set(10,20,10);
light.castShadow = true;
scene.add(light);
scene.add(new THREE.AmbientLight(0x404040));

// ==================== PLAYER ====================
const player = {
    velocity: new THREE.Vector3(),
    onGround: false,
    speed: 0.2,
    sprintMultiplier: 1.7,
    jumpPower: 0.25,
    stamina: 100
};
let keys = {};
let score = 0;
const scoreDiv = document.getElementById("score");
const staminaDiv = document.getElementById("stamina");

window.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
window.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

document.body.addEventListener("click", ()=>document.body.requestPointerLock());

let yaw=0, pitch=0;
window.addEventListener("mousemove", e=>{
    if(document.pointerLockElement===document.body){
        yaw -= e.movementX * 0.002;
        pitch -= e.movementY * 0.002;
        pitch = Math.max(-Math.PI/2, Math.min(Math.PI/2, pitch));
    }
});

// ==================== PLATAFORMAS ====================
const platforms = [];
function createPlatform(x,y,z,w,d,h){
    const geo = new THREE.BoxGeometry(w,h,d);
    const mat = new THREE.MeshStandardMaterial({color:0x8888ff});
    const plat = new THREE.Mesh(geo,mat);
    plat.position.set(x,y+h/2,z);
    plat.castShadow = true;
    plat.receiveShadow = true;
    scene.add(plat);
    platforms.push(plat);
}

// chão
createPlatform(0,0,0,20,20,1);

// plataformas flutuantes
createPlatform(5,2,0,3,3,0.5);
createPlatform(10,4,0,3,3,0.5);
createPlatform(15,6,0,3,3,0.5);
createPlatform(20,8,0,3,3,0.5);
createPlatform(25,10,0,3,3,0.5);

// ==================== FUNÇÕES ====================
function checkCollision(position){
    player.onGround = false;
    for(let plat of platforms){
        const dx = Math.abs(position.x - plat.position.x);
        const dz = Math.abs(position.z - plat.position.z);
        const dy = position.y - plat.position.y;
        if(dx < plat.geometry.parameters.width/2 &&
           dz < plat.geometry.parameters.depth/2 &&
           dy <= plat.geometry.parameters.height/2 &&
           dy > -0.1){
            player.onGround = true;
            return plat.position.y + plat.geometry.parameters.height/2;
        }
    }
    return null;
}

// ==================== LOOP PRINCIPAL ====================
function animate(){
    requestAnimationFrame(animate);

    // MOVIMENTO FPS SUAVE
    const spd = keys["shift"] && player.stamina>0 ? player.speed*player.sprintMultiplier : player.speed;
    if(keys["shift"] && player.stamina>0) player.stamina -= 0.3;
    else if(player.stamina < 100) player.stamina += 0.2;

    let moveDir = new THREE.Vector3();
    const forward = new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));

    if(keys["w"]) moveDir.add(forward.clone().multiplyScalar(-spd));
    if(keys["s"]) moveDir.add(forward.clone().multiplyScalar(spd));
    if(keys["a"]) moveDir.add(right.clone().multiplyScalar(-spd));
    if(keys["d"]) moveDir.add(right.clone().multiplyScalar(spd));

    player.velocity.x = moveDir.x;
    player.velocity.z = moveDir.z;

    // GRAVIDADE
    player.velocity.y -= 0.01;

    // PULO
    if(keys[" "] && player.onGround){ player.velocity.y = player.jumpPower; player.onGround=false; }

    // NOVA POSIÇÃO
    let newPos = camera.position.clone().add(player.velocity);
    const groundY = checkCollision(newPos);
    if(groundY !== null && player.velocity.y <=0){
        newPos.y = groundY;
        player.velocity.y = 0;
    }

    camera.position.copy(newPos);
    camera.rotation.set(pitch,yaw,0);

    // SCORE
    score = Math.max(score, Math.floor(camera.position.y));
    scoreDiv.innerText = `Score: ${score}`;
    staminaDiv.style.width = player.stamina + "%";

    renderer.render(scene,camera);
}
animate();

// ==================== RESIZE ====================
window.addEventListener('resize',()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
