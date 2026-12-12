# Kairós

Web del grupo de estudio Kairós. Hecha con [Hugo](https://gohugo.io) + el tema [Blowfish](https://blowfish.page), con panel de carga en `/admin` ([Sveltia CMS](https://sveltiacms.app)) y publicada en Netlify.

No hay base de datos ni servidor: los contenidos son archivos de texto en este repo. Cuando se publica algo desde el panel, se guarda acá y Netlify rehace la web sola en 1-2 minutos.

## Secciones

| Sección | Qué va | Carpeta |
|---|---|---|
| Escritos | Artículos propios | `content/escritos/` |
| Charlas | Flyer + fecha, lugar, modalidad, link de inscripción | `content/charlas/` |
| Videos | Link de YouTube (puede ser "no listado"); se ve embebido | `content/videos/` |
| Grupos de estudio | Estado, horario, modalidad, inscripción | `content/grupos/` |
| Nosotros / Inicio | Páginas fijas | `content/nosotros/`, `content/_index.md` |

Cada entrada es una carpeta con un `index.md` y sus imágenes al lado. Las entradas que dicen "(ejemplo)" están para ver cómo queda: se borran desde el panel cuando haya contenido real.

## Publicar desde el panel

1. Entrar a `https://<sitio>/admin/` y loguearse con GitHub.
2. Elegir la sección, **Nuevo**, completar y **Guardar**.
3. En 1-2 minutos aparece en la web.

Para sumar a otra persona que publique: invitarla a la organización [Kairos-Organizacion](https://github.com/Kairos-Organizacion) en GitHub (*People > Invite member*) y darle acceso de escritura al repo `kairos`. Entra al panel con su propia cuenta.

## Puesta en marcha (una sola vez)

1. **Netlify**: *Add new project > Import from Git >* elegir este repo. Netlify lee `netlify.toml` (no hay que tocar nada). Opcional: cambiar el nombre del sitio en *Project configuration*.
2. **Login de GitHub para el panel**:
   - En GitHub: *Settings > Developer settings > OAuth Apps > New OAuth App*.
     Homepage URL: la del sitio. Authorization callback URL: `https://api.netlify.com/auth/done`.
   - Copiar el *Client ID* y generar un *Client secret*.
   - En Netlify: *Project configuration > Security > OAuth > Install provider > GitHub* y pegar los dos datos. (No es la sección "Identity".)
3. Si la dirección final no es `kairos.grupo-psi.workers.dev`, actualizar `baseURL` en `config/_default/hugo.toml` y `site_url` / `display_url` en `static/admin/config.yml`.
4. Dominio propio (opcional): *Domain management* en Netlify.

## Trabajar localmente

```bash
git clone --recurse-submodules git@github.com:Kairos-Organizacion/kairos.git
cd kairos
hugo server        # http://localhost:1313
```

Requiere Hugo **extended** 0.168 – 0.171 (lo que soporta Blowfish v3.12; con 0.172 funciona y sólo avisa).

## Dónde se cambia cada cosa

- Nombre, descripción, idioma: `config/_default/languages.es.toml`
- Menú: `config/_default/menus.es.toml`
- Colores y diseño: `config/_default/params.toml` (`colorScheme`, `homepage.layout`, etc. Ver [docs de Blowfish](https://blowfish.page/docs/configuration/))
- Campos del panel: `static/admin/config.yml`
- Lo propio de Kairós (video, ficha de charla/grupo, flyer): `layouts/partials/hero/kairos.html`, `layouts/partials/kairos-ficha.html`, `assets/css/custom.css`
- Tema: submódulo en `themes/blowfish` (fijado en v3.12.0). No editar ahí adentro.
