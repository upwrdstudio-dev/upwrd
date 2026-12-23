// The gallery at the top of the home page: a dark room with three client
// websites standing in it as tall lit screens, and a blank white one at the
// far end. Everything is drawn by one fragment shader that traces each pixel's
// ray against the screens and the floor, so there is no 3D library to download
// and the reflections on the floor are real ones.

export type Shot = {
  /** Camera position and the point it looks at, in metres. */
  pos: [number, number, number]
  at: [number, number, number]
  /** Vertical field of view in degrees. */
  fov: number
  /** Slides the picture across the screen, -1 to 1, without turning the camera. */
  shift: [number, number]
  /** Brightness of the four screens. */
  lit: [number, number, number, number]
  /** How far down each of the three websites is scrolled, 0 to 1. */
  scroll: [number, number, number]
}

// x, z, turn (radians), half width, height
const SCREENS: [number, number, number, number, number][] = [
  [-3.1, 0, 0.62, 1.15, 2.6],
  [3.1, -2.2, -0.62, 1.15, 2.6],
  [-2.9, -6.2, 0.55, 1.15, 2.6],
  [0, -11.5, 0, 1.4, 3.5],
]
/** Where the blank screen stands. */
export const DOOR_Z = SCREENS[3][1]
/** Height of the website pictures, in widths. */
const PAGE = 2.15

const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1., 0., 1.); }`

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
out vec4 outColor;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uCam;
uniform float uTan, uTexW;
uniform vec2 uShift;
uniform vec4 uA[4];   // x, z, sin, cos
uniform vec4 uB[4];   // half width, height, scroll, light
uniform int uOrder[4];
uniform sampler2DArray uSites;
uniform sampler2D uNoise;

const float PAGE = ${PAGE.toFixed(3)};
const float DEEP = .09;

float hash(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }

// Place on a screen (0-1, from its top left) to place in the website picture.
vec2 page(vec4 b, vec2 uv){ float seen = b.y/(2.*b.x*PAGE); return vec2(uv.x, b.z*(1.-seen) + uv.y*seen); }

// The blank screen glows blue from far away and turns white as it brightens.
vec3 blank(){ float l=max(uB[3].w,.01); return mix(vec3(.012,.05,.62)*l, vec3(min(l*1.35,1.)), smoothstep(.36,.82,l))/l; }

vec3 blurred(int i, vec2 uv, float lod){
  if(i==3) return blank();
  return textureLod(uSites, vec3(page(uB[i], clamp(uv, .0, 1.)), float(i)), lod).rgb;
}
vec3 average(int i, vec2 uv){ return blurred(i, clamp(uv, .2, .8), log2(uTexW)-2.6); }
// The blank screen is white to look at but throws a cool light into the room.
vec3 thrown(int i, vec2 uv){ return i==3 ? vec3(.30,.44,1.) : average(i,uv)*vec3(1.55,1.35,1.2)+vec3(.012,.008,.005); }

void main(){
  vec2 ndc = (gl_FragCoord.xy/uRes*2.-1.) - uShift;
  vec3 rd = normalize(uCam * vec3(ndc.x*uTan*uRes.x/uRes.y, ndc.y*uTan, -1.));
  vec3 col = vec3(.0022,.0022,.0026);
  float grainA = hash(gl_FragCoord.xy);

  // Light hanging in the air around each screen.
  for(int i=0;i<4;i++){
    vec4 a=uA[i], b=uB[i];
    vec3 n=vec3(a.z,0,a.w), r=vec3(a.w,0,-a.z), c=vec3(a.x,0,a.y);
    float dn=dot(rd,n); if(dn>-.02) continue;
    float t=dot(c-uPos,n)/dn; if(t<0.) continue;
    vec3 p=uPos+rd*t-c; vec2 q=vec2(dot(p,r), p.y-b.y*.5);
    float d=length(max(abs(q)-vec2(b.x,b.y*.5),0.));
    vec3 g=thrown(i, vec2(q.x/(2.*b.x)+.5, .5-q.y/b.y))*b.w;
    col += g*(.030*exp(-d*1.5)+.010*exp(-d*.45))*min(1.,-dn*1.6);
  }

  // The floor: polished concrete.
  if(rd.y<-.0005){
    float t=-uPos.y/rd.y; vec3 P=uPos+rd*t;
    float far=exp(-t*.03);
    vec4 n1=texture(uNoise,P.xz*.021), n2=texture(uNoise,P.xz*.057+.37), n3=texture(uNoise,P.xz*.31);
    float cl=n1.r*.55+n2.g*.45, fine=n3.b;
    vec3 fl=vec3(0);
    vec3 N=normalize(vec3((n2.r+n3.r*.6-.8)*.010, 1., (n2.b+n3.g*.6-.8)*.010));
    vec3 R=reflect(rd,N); R.y=abs(R.y);
    float cosv=-rd.y, F=.055+.945*pow(1.-cosv,5.);
    float rough=mix(.016,.062,smoothstep(.25,.75,cl))+fine*.012;
    float ang=grainA*6.2832;
    for(int k=0;k<4;k++){
      int i=uOrder[k]; vec4 a=uA[i], b=uB[i];
      if(b.w<.002) continue;
      vec3 n=vec3(a.z,0,a.w), r=vec3(a.w,0,-a.z), c=vec3(a.x,0,a.y);
      // Light falling on the floor.
      vec3 L=c+vec3(0,b.y*.45,0)-P; float d2=dot(L,L), il=inversesqrt(d2);
      float front=dot(-L*il,n);
      if(front>0.) fl += thrown(i,vec2(.5,.6))*b.w*(2.*b.x*b.y)*front*(L.y*il)/(d2+.6)*.050*(.55+.9*cl)*(.8+.4*fine);
      // Its reflection, softer the further the light has travelled.
      float dn=dot(R,n); if(dn>-.001) continue;
      float s=dot(c-P,n)/dn; if(s<0.) continue;
      vec3 h=P+R*s-c; vec2 q=vec2(dot(h,r)/(2.*b.x)+.5, 1.-h.y/b.y);
      float w=rough*s+.004; vec2 bw=vec2(w/(2.*b.x), w*2.2/b.y);
      vec2 e=smoothstep(-bw,bw,q)*smoothstep(-bw,bw,1.-q); float cov=e.x*e.y;
      if(cov<.002) continue;
      float lod=max(0.,log2(w*uTexW/(2.*b.x)*1.1));
      vec3 s4=vec3(0); for(int j=0;j<4;j++){ float an=ang+float(j)*1.5708; s4+=blurred(i,q+vec2(cos(an),sin(an))*bw*.8,lod); }
      fl = mix(fl, fl*.6, cov*F) + s4*.25*b.w*cov*min(1.,F*1.25+.05)*(.8+.4*fine);
    }
    col = mix(col, fl+vec3(.0010), far) ;
  }

  // The screens, furthest first.
  for(int k=0;k<4;k++){
    int i=uOrder[k]; vec4 a=uA[i], b=uB[i];
    vec3 n=vec3(a.z,0,a.w), r=vec3(a.w,0,-a.z), c=vec3(a.x,0,a.y);
    // the side facing the camera
    float sd=sign(dot(uPos-c,r)); vec3 cs=c+r*b.x*sd; float dr=dot(rd,r);
    float ts=dot(cs-uPos,r)/dr; vec3 ps=uPos+rd*ts-cs;
    vec2 qs=vec2(-dot(ps,n)/DEEP, ps.y/b.y), fs=fwidth(qs)+1e-6;
    vec2 cs2=clamp(min(qs,1.-qs)/fs+.5,0.,1.);
    float cv=(ts>0. && dr*sd<0.) ? cs2.x*cs2.y : 0.;
    vec3 edge=average(i,vec2(sd*.5+.5,1.-clamp(qs.y,0.,1.)));
    col=mix(col, vec3(.010,.010,.011)+edge*b.w*.09*exp(-max(qs.x,0.)*2.2), cv);
    // the front
    float dn=dot(rd,n); float t=dot(c-uPos,n)/dn; vec3 p=uPos+rd*t-c;
    vec2 q=vec2(dot(p,r)/(2.*b.x)+.5, 1.-p.y/b.y); vec2 fw=fwidth(q)+1e-6;
    vec2 e=clamp(min(q,1.-q)/fw+.5,0.,1.); float cov=e.x*e.y;
    vec2 pg=page(b,q); vec2 gx=dFdx(pg), gy=dFdy(pg);
    if(t>0. && dn<0. && cov>0.){
      vec3 s = i==3 ? blank() : textureGrad(uSites, vec3(clamp(pg,0.,1.),float(i)), gx, gy).rgb;
      col=mix(col, s*b.w+(i==3?0.:.0015), cov);
    }
  }

  vec3 srgb = mix(col*12.92, 1.055*pow(max(col,vec3(0)),vec3(1./2.4))-.055, step(.0031308,col));
  // Half a step of noise keeps the dark gradients from showing bands.
  srgb += (grainA-.5)/255.*1.6*(1.-step(.995,srgb));
  outColor=vec4(srgb,1.);
}`

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const blend = <T extends number[]>(a: T, b: T, t: number) => a.map((v, i) => mix(v, b[i], t)) as T

export function between(a: Shot, b: Shot, t: number): Shot {
  return {
    pos: blend(a.pos, b.pos, t),
    at: blend(a.at, b.at, t),
    fov: mix(a.fov, b.fov, t),
    shift: blend(a.shift, b.shift, t),
    lit: blend(a.lit, b.lit, t),
    scroll: blend(a.scroll, b.scroll, t),
  }
}

/** A camera facing one of the screens: how far away, and how far off to the side. */
export function facing(i: number, dist: number, side = 0, height = 1.3, narrow = 1): Pick<Shot, 'pos' | 'at'> {
  const [x0, z, turn] = SCREENS[i]
  const x = x0 * narrow
  const [s, c] = [Math.sin(turn + side), Math.cos(turn + side)]
  return { pos: [x + s * dist, height, z + c * dist], at: [x, height, z] }
}

export class Gallery {
  private gl: WebGL2RenderingContext
  private u: Record<string, WebGLUniformLocation | null> = {}
  private texW = 1
  private narrow = 1

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' })
    if (!gl) throw new Error('WebGL2 is not available')
    this.gl = gl
    const program = gl.createProgram()!
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link')
    gl.useProgram(program)
    for (const name of ['uRes', 'uPos', 'uCam', 'uTan', 'uTexW', 'uShift', 'uA', 'uB', 'uOrder', 'uSites', 'uNoise']) this.u[name] = gl.getUniformLocation(program, name)
    gl.bindVertexArray(gl.createVertexArray())
    this.noise()
  }

  /** Soft cloudy noise for the wear on the floor, repeating at its edges. */
  private noise() {
    const { gl } = this
    const N = 256
    const data = new Uint8Array(N * N * 4)
    let seed = 7
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let ch = 0; ch < 4; ch++) {
      const sum = new Float32Array(N * N)
      for (let cells = 8, amp = 0.5; cells <= 64; cells *= 2, amp /= 2) {
        const grid = Array.from({ length: cells * cells }, random)
        for (let y = 0; y < N; y++) {
          const gy = (y / N) * cells
          const y0 = Math.floor(gy)
          const ty = (gy - y0) ** 2 * (3 - 2 * (gy - y0))
          for (let x = 0; x < N; x++) {
            const gx = (x / N) * cells
            const x0 = Math.floor(gx)
            const tx = (gx - x0) ** 2 * (3 - 2 * (gx - x0))
            const at = (i: number, j: number) => grid[(j % cells) * cells + (i % cells)]
            sum[y * N + x] += amp * mix(mix(at(x0, y0), at(x0 + 1, y0), tx), mix(at(x0, y0 + 1), at(x0 + 1, y0 + 1), tx), ty)
          }
        }
      }
      for (let i = 0; i < N * N; i++) data[i * 4 + ch] = Math.min(1, Math.max(0, (sum[i] - 0.22) / 0.5)) * 255
    }
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, data)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.uniform1i(this.u.uNoise, 1)
    gl.activeTexture(gl.TEXTURE0)
  }

  /** Downloads the website pictures. Rejects if one is missing. */
  async load(urls: string[]) {
    const images = await Promise.all(
      urls.map(async (url) => {
        const res = await fetch(url)
        if (!res.ok) throw new Error(url)
        return createImageBitmap(await res.blob())
      }),
    )
    const { gl } = this
    const { width, height } = images[0]
    this.texW = width
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture())
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(width, height))) + 1, gl.SRGB8_ALPHA8, width, height, images.length)
    images.forEach((image, i) => {
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, width, height, 1, gl.RGBA, gl.UNSIGNED_BYTE, image)
      image.close()
    })
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    const sharp = gl.getExtension('EXT_texture_filter_anisotropic')
    if (sharp) gl.texParameterf(gl.TEXTURE_2D_ARRAY, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8)
  }

  /** `narrow` brings the two rows of screens closer together, for phones. */
  resize(width: number, height: number, narrow = 1) {
    this.narrow = narrow
    this.canvas.width = Math.round(width)
    this.canvas.height = Math.round(height)
  }

  draw({ pos, at, fov, shift, lit, scroll }: Shot) {
    const { gl, u } = this
    const f = at.map((v, i) => v - pos[i])
    const fl = Math.hypot(...f)
    const [fx, fy, fz] = f.map((v) => v / fl)
    const rl = Math.hypot(fz, fx)
    const [rx, rz] = [-fz / rl, fx / rl]
    const up = [-rz * fy, rz * fx - rx * fz, rx * fy]
    gl.viewport(0, 0, this.canvas.width, this.canvas.height)
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height)
    gl.uniform3fv(u.uPos, pos)
    gl.uniformMatrix3fv(u.uCam, false, [rx, 0, rz, ...up, -fx, -fy, -fz])
    gl.uniform1f(u.uTan, Math.tan((fov * Math.PI) / 360))
    gl.uniform1f(u.uTexW, this.texW)
    gl.uniform2fv(u.uShift, shift)
    gl.uniform4fv(u.uB, SCREENS.flatMap(([, , , hw, h], i) => [hw, h, scroll[i] ?? 0, lit[i]]))
    gl.uniform4fv(u.uA, SCREENS.flatMap(([x, z, turn]) => [x * this.narrow, z, Math.sin(turn), Math.cos(turn)]))
    const away = SCREENS.map(([x, z]) => Math.hypot(x * this.narrow - pos[0], z - pos[2]))
    gl.uniform1iv(u.uOrder, [0, 1, 2, 3].sort((a, b) => away[b] - away[a]))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  destroy() {
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
