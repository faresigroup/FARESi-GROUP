/* FARESI GROUP — Three.js scene for the Services section (one spinning 3D icon per service) */

function scene() {
  const c = $('#gl');
  if (RM || !window.THREE) return c.parentElement.remove();
  try {
    const R = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: !mob });
    R.setPixelRatio(Math.min(devicePixelRatio, mob ? 1.5 : 2));
    const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(40, 1, .1, 50);
    C.position.z = 6.4;
    const mat = new THREE.MeshStandardMaterial({ color: 0x0756f7, metalness: .7, roughness: .28 });
    const glass = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: .1, roughness: .15 });
    const seg = mob ? 20 : 36;
    const mk = (geo, m, x = 0, y = 0, z = 0) => {
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z);
      return o
    };
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1, .3, mob ? 90 : 200, mob ? 12 : 24, 2, 3), mat);
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.95, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: .18 }));

    // 1 · Photography: camera
    const cam = new THREE.Group();
    cam.add(mk(new THREE.BoxGeometry(2.3, 1.45, .9), mat));
    cam.add(mk(new THREE.BoxGeometry(.8, .3, .6), mat, -.55, .87, 0));
    cam.add(mk(new THREE.BoxGeometry(.32, .2, .25), mat, .8, .82, 0));
    const lens = mk(new THREE.CylinderGeometry(.58, .66, .5, seg), mat, .2, 0, .65);
    lens.rotation.x = Math.PI / 2;
    cam.add(lens);
    cam.add(mk(new THREE.TorusGeometry(.62, .07, 12, seg), mat, .2, 0, .92));
    const disc = mk(new THREE.CylinderGeometry(.42, .42, .06, seg), glass, .2, 0, .93);
    disc.rotation.x = Math.PI / 2;
    cam.add(disc);

    // 2 · Video editing: play button inside a ring
    const film = new THREE.Group();
    film.add(mk(new THREE.TorusGeometry(1.25, .17, 16, seg * 2), mat));
    const tg = new THREE.Group();
    tg.rotation.z = Math.PI / 2;
    tg.position.x = .12;
    const tri = mk(new THREE.CylinderGeometry(.72, .72, .34, 3), glass);
    tri.rotation.x = Math.PI / 2;
    tg.add(tri);
    film.add(tg);

    // 3 · Graphic design: circle, square and triangle
    const design = new THREE.Group();
    design.add(mk(new THREE.SphereGeometry(.6, seg, 24), mat, -.85, -.55, 0));
    const cube = mk(new THREE.BoxGeometry(1, 1, 1), mat, .85, -.55, 0);
    cube.rotation.set(.4, .5, 0);
    design.add(cube);
    design.add(mk(new THREE.ConeGeometry(.7, 1.3, 3), glass, 0, .75, 0));

    // 4 · Media buying & digital marketing: megaphone
    const mega = new THREE.Group();
    const horn = mk(new THREE.CylinderGeometry(1, .36, 1.5, seg), mat, .25, 0, 0);
    horn.rotation.z = -Math.PI / 2;
    const mouth = mk(new THREE.CylinderGeometry(.3, .3, .45, seg), mat, -.75, 0, 0);
    mouth.rotation.z = Math.PI / 2;
    const grip = mk(new THREE.BoxGeometry(.32, .75, .32), mat, -.3, -.85, 0);
    grip.rotation.z = .35;
    mega.add(horn, mouth, grip);
    [.75, 1].forEach(r => {
      const w = mk(new THREE.TorusGeometry(r, .05, 8, seg, Math.PI * .7), glass, .75, 0, 0);
      w.rotation.z = -Math.PI * .35;
      mega.add(w)
    });
    mega.position.x = -.4;

    // the first part is the original knot (shown when no service is selected); the rest follow the SERVICES order
    const icons = [cam, film, design, mega];
    const parts = [knot, ...icons];
    parts.forEach(o => {
      o.scale.setScalar(0);
      o.visible = false
    });
    const g = new THREE.Group();
    g.add(shell, ...parts);
    S.add(g, new THREE.AmbientLight(0xffffff, .55));
    const d = new THREE.DirectionalLight(0xffffff, 2.2);
    d.position.set(3, 4, 5);
    const p = new THREE.PointLight(0x6f9bff, 40, 20);
    p.position.set(-4, -2, 3);
    S.add(d, p);
    const cols = [0x0756f7, 0x3b7bff, 0x1e6bff, 0x6f9bff, 0x0a3fc0, 0x4f8cff, 0x2a63e8].map(h => new THREE.Color(h));
    let ti = 0, mx = 0, my = 0, tr = 0;
    setActive = i => {
      ti = i
    };
    addEventListener('pointermove', e => {
      mx = e.clientX / innerWidth - .5;
      my = e.clientY / innerHeight - .5
    }, { passive: true });
    const size = () => {
      const w = c.clientWidth, h = c.clientHeight;
      R.setSize(w, h, false);
      C.aspect = w / h;
      C.updateProjectionMatrix()
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    let on = false, raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      tr += .0035;
      g.rotation.y += (mx * 1.2 + tr - g.rotation.y) * .05;
      g.rotation.x += (my * .8 - g.rotation.x) * .05;
      shell.rotation.y -= .002;
      mat.color.lerp(cols[Math.max(ti, 0) % cols.length], .06);
      const want = icons[ti] ? ti + 1 : 0;
      parts.forEach((o, k) => {
        const s = o.scale.x + ((k === want ? 1 : 0) - o.scale.x) * .12;
        o.scale.setScalar(s);
        o.visible = s > .02
      });
      R.render(S, C)
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) {
        on = true;
        tick()
      } else if (!e.isIntersecting) {
        on = false;
        cancelAnimationFrame(raf)
      }
    });
    io.observe(c);
    addEventListener('pagehide', () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      g.traverse(o => {
        if (o.geometry) o.geometry.dispose()
      });
      mat.dispose();
      glass.dispose();
      shell.material.dispose();
      R.dispose()
    })
  } catch (e) {
    c.parentElement.remove()
  }
}
