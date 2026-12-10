import { useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { OrbitControls, Text } from "@react-three/drei";
import "./Campus3D.css";

const buildings = [
  { name: "Academic Block", x: -4, z: -2, color: "#3979e8", rooms: 24, floors: 4 },
  { name: "Central Library", x: 0, z: -3, color: "#8b65e8", rooms: 12, floors: 3 },
  { name: "Computer Laboratory", x: 4, z: -2, color: "#299caa", rooms: 8, floors: 2 },
  { name: "Student Centre", x: -2, z: 3, color: "#d18b49", rooms: 10, floors: 2 },
  { name: "Sports Complex", x: 3, z: 3, color: "#48a779", rooms: 6, floors: 2 },
];

function Building({ building, onSelect }) {
  const floors = building.floors || 3;
  const width = 2.8;
  const depth = 2.5;
  const floorHeight = 1.05;
  const height = floors * floorHeight;

  const windows = [];

  for (let floor = 0; floor < floors; floor++) {
    for (let col = 0; col < 4; col++) {
      windows.push({
        x: -0.9 + col * 0.6,
        y: 0.75 + floor * floorHeight,
        key: `front-${floor}-${col}`,
        side: "front",
      });
    }

    for (let col = 0; col < 3; col++) {
      windows.push({
        x: -0.7 + col * 0.7,
        y: 0.75 + floor * floorHeight,
        key: `side-${floor}-${col}`,
        side: "side",
      });
    }
  }

  return (
    <group
      position={[building.x, 0, building.z]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(building);
      }}
    >
      {/* Main building structure */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          color="#263d59"
          roughness={0.35}
          metalness={0.35}
        />
      </mesh>

      {/* Glass facade - front windows */}
      {windows.filter(w => w.side === "front").map(w => (
        <mesh
          key={w.key}
          position={[w.x, w.y, depth / 2 + 0.015]}
        >
          <boxGeometry args={[0.43, 0.58, 0.035]} />
          <meshStandardMaterial
            color="#70c9ff"
            emissive="#145080"
            emissiveIntensity={0.35}
            metalness={0.65}
            roughness={0.18}
          />
        </mesh>
      ))}

      {/* Side windows */}
      {windows.filter(w => w.side === "side").map(w => (
        <mesh
          key={w.key}
          position={[width / 2 + 0.015, w.y, w.x]}
        >
          <boxGeometry args={[0.035, 0.58, 0.48]} />
          <meshStandardMaterial
            color="#70c9ff"
            emissive="#145080"
            emissiveIntensity={0.35}
            metalness={0.65}
            roughness={0.18}
          />
        </mesh>
      ))}

      {/* Floor separation bands */}
      {Array.from({ length: floors + 1 }, (_, i) => (
        <mesh key={i} position={[0, i * floorHeight, 0]}>
          <boxGeometry args={[width + 0.12, 0.09, depth + 0.12]} />
          <meshStandardMaterial
            color="#a7c9e8"
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Entrance canopy */}
      <mesh position={[0, 0.65, depth / 2 + 0.35]}>
        <boxGeometry args={[1.35, 0.15, 0.8]} />
        <meshStandardMaterial
          color="#a8c9ed"
          metalness={0.6}
        />
      </mesh>

      {/* Entrance pillars */}
      {[-0.48, 0.48].map(x => (
        <mesh
          key={x}
          position={[x, 0.3, depth / 2 + 0.5]}
        >
          <boxGeometry args={[0.12, 0.6, 0.12]} />
          <meshStandardMaterial color="#d4e5f5" />
        </mesh>
      ))}

      {/* Rooftop structure */}
      <mesh position={[0, height + 0.2, 0]}>
        <boxGeometry args={[width + 0.25, 0.3, depth + 0.25]} />
        <meshStandardMaterial
          color="#b7d3ed"
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Rooftop utility block */}
      <mesh position={[0.55, height + 0.58, -0.35]}>
        <boxGeometry args={[0.75, 0.55, 0.7]} />
        <meshStandardMaterial color="#526d8b" />
      </mesh>

      {/* Building name */}
      <Text
        position={[0, height + 1, 0]}
        fontSize={0.28}
        color="white"
        anchorX="center"
        outlineWidth={0.025}
        outlineColor="#071426"
      >
        {building.name}
      </Text>
    </group>
  );
}


function CampusScene({ onSelect }) {
  return (
    <>
      {/* Warm cream sky/background */}
      <color attach="background" args={["#F6F6F1"]} />

      {/* Soft natural lighting */}
      <ambientLight intensity={1.5} color="#fffdf5" />

      <directionalLight
        position={[8, 14, 8]}
        intensity={2.0}
        color="#fff8e8"
      />

      <pointLight
        position={[0, 8, 0]}
        intensity={0.5}
        color="#e4edda"
      />

      {/* Sage green campus ground */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 25]} />
        <meshStandardMaterial
          color="#E5EADF"
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* Subtle sage-grey grid */}
      <gridHelper
        args={[30, 30, "#B8C7B3", "#D0D9CB"]}
        position={[0, -0.085, 0]}
      />

      {/* Existing campus buildings */}
      {buildings.map((building) => (
        <Building
          key={building.name}
          building={building}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}


function RoomFurniture({ isLab }) {
  return (
    <group>
      {/* Study / computer desks */}
      {[-0.85, 0.85].map((x) => (
        <group key={x} position={[x, 0, -0.35]}>
          <mesh position={[0, 0.65, 0]}>
            <boxGeometry args={[0.95, 0.09, 0.65]} />
            <meshStandardMaterial color="#a87950" roughness={0.55} />
          </mesh>

          {/* Desk legs */}
          {[-0.4, 0.4].map((lx) =>
            [-0.25, 0.25].map((lz) => (
              <mesh key={`${lx}-${lz}`} position={[lx, 0.32, lz]}>
                <boxGeometry args={[0.055, 0.65, 0.055]} />
                <meshStandardMaterial color="#52677d" />
              </mesh>
            ))
          )}

          {isLab && (
            <>
              {/* Monitor */}
              <mesh position={[0, 1.05, -0.12]}>
                <boxGeometry args={[0.52, 0.34, 0.07]} />
                <meshStandardMaterial
                  color="#111d32"
                  emissive="#168cff"
                  emissiveIntensity={0.7}
                  metalness={0.4}
                />
              </mesh>

              <mesh position={[0, 0.84, -0.12]}>
                <boxGeometry args={[0.08, 0.12, 0.08]} />
                <meshStandardMaterial color="#9eb5ce" />
              </mesh>

              {/* Keyboard */}
              <mesh position={[0, 0.73, 0.12]}>
                <boxGeometry args={[0.36, 0.025, 0.13]} />
                <meshStandardMaterial color="#26384e" />
              </mesh>
            </>
          )}

          {/* Chair */}
          <mesh position={[0, 0.35, 0.75]}>
            <boxGeometry args={[0.5, 0.12, 0.5]} />
            <meshStandardMaterial color="#344f70" />
          </mesh>

          <mesh position={[0, 0.65, 0.95]}>
            <boxGeometry args={[0.5, 0.55, 0.1]} />
            <meshStandardMaterial color="#45688e" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Room({ number, type, position, onSelect, isLab }) {
  return (
    <group
  position={position}
  onClick={(event) => {
    event.stopPropagation();

    onSelect({
      number,
      name: `Room ${number}`,
      type,
      capacity: isLab ? 40 : 60,
    });
  }}
>
      {/* Room floor */}
      <mesh
        position={[0, 0, 0]}
        
      >
        <boxGeometry args={[3.7, 0.16, 3.5]} />
        <meshStandardMaterial
          color="#a8bfd4"
          roughness={0.7}
        />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.35, -1.72]}>
        <boxGeometry args={[3.7, 2.7, 0.14]} />
        <meshStandardMaterial color="#d5e3ee" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-1.8, 1.35, 0]}>
        <boxGeometry args={[0.14, 2.7, 3.5]} />
        <meshStandardMaterial color="#c1d4e4" />
      </mesh>

      {/* Right wall */}
      <mesh position={[1.8, 1.35, 0]}>
        <boxGeometry args={[0.14, 2.7, 3.5]} />
        <meshStandardMaterial color="#c1d4e4" />
      </mesh>

      {/* Front wall sections with doorway */}
      {[-1.15, 1.15].map((x) => (
        <mesh key={x} position={[x, 1.35, 1.72]}>
          <boxGeometry args={[1.4, 2.7, 0.14]} />
          <meshStandardMaterial color="#d5e3ee" />
        </mesh>
      ))}

      {/* Door */}
      <mesh position={[0, 1.05, 1.68]}>
        <boxGeometry args={[0.8, 2.1, 0.07]} />
        <meshStandardMaterial
          color="#805b3e"
          roughness={0.6}
        />
      </mesh>

      {/* Window */}
      <mesh position={[0, 1.8, -1.63]}>
        <boxGeometry args={[1.35, 0.7, 0.045]} />
        <meshStandardMaterial
          color="#66cfff"
          emissive="#1689cb"
          emissiveIntensity={0.35}
          metalness={0.65}
          roughness={0.15}
        />
      </mesh>

      {/* Ceiling light */}
      <mesh position={[0, 2.65, 0]}>
        <boxGeometry args={[1.1, 0.045, 0.25]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#d8edff"
          emissiveIntensity={1.3}
        />
      </mesh>

      {/* Furniture */}
      <RoomFurniture isLab={isLab} />

      {/* Room label */}
      <Text
        position={[0, 3.05, 0]}
        fontSize={0.28}
        color="#142c46"
        anchorX="center"
        outlineWidth={0.01}
        outlineColor="white"
      >
        {`ROOM ${number}`}
      </Text>
    </group>
  );
}

function FloorScene({ building, floor, onRoomSelect }) {
  const roomsPerFloor = Math.ceil(building.rooms / building.floors);
  const firstRoom = (floor - 1) * roomsPerFloor;

  const roomCount = Math.min(
    roomsPerFloor,
    building.rooms - firstRoom
  );

  const isLab = building.name.includes("Laboratory");

 const buildingRoomTypes = {
  "Academic Block": [
    "Classroom",
    "Lecture Hall",
    "Seminar Room",
    "Faculty Room",
    "Department Office",
    "Project Room",
  ],

  "Central Library": [
    "Reading Hall",
    "Digital Library",
    "Reference Section",
    "Discussion Room",
    "Book Storage",
  ],

  "Computer Laboratory": [
    "Computer Laboratory",
    "Programming Laboratory",
    "Networking Laboratory",
    "Software Development Lab",
    "Project Laboratory",
  ],

  "Student Centre": [
    "Student Activity Room",
    "Meeting Room",
    "Student Council Office",
    "Multipurpose Hall",
  ],

  "Sports Complex": [
    "Indoor Sports Hall",
    "Fitness Centre",
    "Equipment Room",
    "Changing Room",
  ],
};

const roomTypes =
  buildingRoomTypes[building.name] || ["General Purpose Room"];
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight
        position={[5, 12, 8]}
        intensity={2}
        castShadow
      />
      <pointLight
        position={[0, 6, 0]}
        intensity={1.5}
        color="#75baff"
      />

      {/* Main floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.18, 0]}
        receiveShadow
      >
        <planeGeometry args={[21, 16]} />
        <meshStandardMaterial
          color="#526c83"
          roughness={0.75}
        />
      </mesh>

      {/* Central corridor */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[19, 0.16, 1.8]} />
        <meshStandardMaterial
          color="#d2dce6"
          roughness={0.5}
        />
      </mesh>

      {/* Corridor lighting strips */}
      {[-7, -3.5, 0, 3.5, 7].map((x) => (
        <mesh key={x} position={[x, 0.12, 0]}>
          <boxGeometry args={[0.08, 0.025, 1.5]} />
          <meshStandardMaterial
            color="#66caff"
            emissive="#168bff"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Rooms */}
      {Array.from({ length: roomCount }, (_, index) => {
        const number = firstRoom + index + 1;
        const col = index % 4;
        const row = Math.floor(index / 4);
const x = (col - 1.5) * 3.9;
const z = row === 0 ? -3.4 : 3.4;
        return (
          <Room
            key={number}
            number={number}
            type={roomTypes[index % roomTypes.length]}
            position={[x, 0.1, z]}
            isLab={isLab}
            onSelect={(room) =>
              onRoomSelect({ ...room, floor })
            }
          />
        );
      })}

      {/* Staircase */}
      <group position={[9.1, 0, 0]}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh
            key={i}
            position={[0, 0.12 + i * 0.15, -1.3 + i * 0.3]}
          >
            <boxGeometry args={[1.5, 0.22, 0.4]} />
            <meshStandardMaterial color="#a8c2d8" />
          </mesh>
        ))}

        <Text
          position={[0, 2, 1.6]}
          fontSize={0.3}
          color="white"
          anchorX="center"
        >
          STAIRS
        </Text>
      </group>

      {/* Direction sign */}
      <Text
        position={[0, 1.1, 0.95]}
        fontSize={0.25}
        color="#163b61"
        anchorX="center"
      >
        MAIN CORRIDOR
      </Text>
    </>
  );
}
function CameraTransition({ building, active, onComplete }) {
  const { camera } = useThree();
  const progress = useRef(0);
  const completed = useRef(false);

  const start = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const lookStart = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (!active || !building || completed.current) return;

    if (progress.current === 0) {
      start.current.copy(camera.position);
      lookStart.current.set(0, 0, 0);

      target.current.set(
        building.x,
        2.2,
        building.z + 5.5
      );

      lookTarget.current.set(
        building.x,
        1.2,
        building.z
      );
    }

    progress.current = Math.min(
      progress.current + delta / 2.2,
      1
    );

    const smooth = THREE.MathUtils.smoothstep(
      progress.current,
      0,
      1
    );

    camera.position.lerpVectors(
      start.current,
      target.current,
      smooth
    );

    const look = new THREE.Vector3().lerpVectors(
      lookStart.current,
      lookTarget.current,
      smooth
    );

    camera.lookAt(look);

    if (progress.current >= 1 && !completed.current) {
      completed.current = true;
      onComplete();
    }
  });

  return null;
}
export default function Campus3D() {
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("campus");
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(null);
const [isEntering, setIsEntering] = useState(false);
 function enterBuilding() {
  setIsEntering(true);

  setTimeout(() => {
    setSelectedFloor(1);
    setSelectedRoom(null);
    setView("building");
    setIsEntering(false);
  }, 900);
}

  function returnToCampus() {
    setView("campus");
    setSelected(null);
    setSelectedRoom(null);
  }

  return (
    <div className="campus3d-page">

      <div className="campus3d-heading">
        <div>
          <span>IMMERSIVE CAMPUS EXPERIENCE</span>
          <h1>
            {view === "campus" ? "Explore Your Campus" : selected?.name}
          </h1>
          <p>
            {view === "campus"
              ? "Select a building to explore its interior."
              : `Explore ${selected?.name} floor by floor.`}
          </p>
        </div>

        <span className="campus-live">● 3D ENVIRONMENT</span>
      </div>

      {view === "building" && (
        <div className="floor-toolbar">
          <button
            className="back-campus"
            onClick={returnToCampus}
          >
            ← Back to Campus
          </button>

          <div className="floor-buttons">
            {Array.from(
              { length: selected.floors },
              (_, index) => index + 1
            ).map((floor) => (
              <button
                key={floor}
                className={selectedFloor === floor ? "floor-active" : ""}
                onClick={() => {
                  setSelectedFloor(floor);
                  setSelectedRoom(null);
                }}
              >
                Floor {floor}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="campus3d-view">

      <Canvas
  camera={{ position: [8, 9, 11], fov: 45 }}
>
  {view === "campus" && isEntering && selected && (
    <CameraTransition
      building={selected}
      active={isEntering}
      onComplete={() => {
        setSelectedFloor(1);
        setSelectedRoom(null);
        setView("building");
        setIsEntering(false);
      }}
    />
  )}

  <OrbitControls enabled={!isEntering} />

  {/* Keep your existing 3D scene code below */}

        
          {view === "campus" ? (
            <CampusScene onSelect={setSelected} />
          ) : (
            <FloorScene
              building={selected}
              floor={selectedFloor}
              onRoomSelect={setSelectedRoom}
            />
          )}

          <OrbitControls
            enableDamping
            minDistance={view === "campus" ? 7 : 5}
            maxDistance={view === "campus" ? 25 : 20}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>

        {view === "campus" && selected && (
          <div className="building-panel">
            <button onClick={() => setSelected(null)}>✕</button>
            <span>SELECTED BUILDING</span>
            <h2>{selected.name}</h2>
            <p>{selected.rooms} rooms · {selected.floors} floors</p>

            <button onClick={enterBuilding}>
              Explore Building →
            </button>
          </div>
        )}

        {view === "building" && (
          <div className="building-panel room-panel">
            <span>BUILDING EXPLORER</span>
            <h2>{selected.name}</h2>
            <p>Floor {selectedFloor}</p>

            {selectedRoom ? (
              <>
                <h3>{selectedRoom.name}</h3>
                <p>{selectedRoom.type}</p>
                <p>Sample capacity: {selectedRoom.capacity} students</p>
                <button onClick={() => setSelectedRoom(null)}>
                  Back to Floor
                </button>
              </>
            ) : (
              <p>Select a room from the 3D floor layout.</p>
            )}
          </div>
        )}
      </div>

      <p className="campus3d-hint">
        Drag to rotate · Scroll to zoom · Click buildings or rooms to explore
      </p>

    </div>
  );
}