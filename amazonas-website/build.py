# Builds index.html, menu.html, catering.html from shared partials. Run: python3 build.py
import os
OUT = os.path.dirname(os.path.abspath(__file__))
ORDER = 'https://food.amazonaslatinmarket.com/pickup-restaurant'
DELIV = 'https://food.amazonaslatinmarket.com/delivery-restaurant'
TEL = 'tel:+17377756901'
PHONE = '(737) 775-6901'
DIRS = 'https://www.google.com/maps/dir/?api=1&amp;destination=13702%20Thermal%20Dr%2C%20Austin%2C%20TX%2078728'
IG = 'https://www.instagram.com/amazonasfoodatx/'
CUR = ' aria-current="page"'
CURT = ' aria-current="true"'
FP = ' fetchpriority="high"'
EXT = 'target="_blank" rel="noopener"'

def t(es, en=None):
    return es if en is None else f'<span class="es">{es}</span><span class="en">{en}</span>'

def u(pid, w, h, q=70):
    return f'https://images.unsplash.com/photo-{pid}?auto=format&amp;fit=crop&amp;w={w}&amp;h={h}&amp;q={q}'

def img(pid, w, h, alt='', cls='', eager=False, q=70):
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    c = f' class="{cls}"' if cls else ''
    return f'<img{c} alt="{alt}" width="{w}" height="{h}" {load} src="{u(pid, w, h, q)}">'

FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..500&amp;family=Instrument+Sans:wght@400..600&amp;display=swap'

def head(title, desc, theme, preload=None):
    pre = f'\n<link rel="preload" as="image" fetchpriority="high" href="{preload}">' if preload else ''
    return f'''<!DOCTYPE html>
<html lang="es" data-lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<!-- concept demo: remove noindex only when the owner approves and it goes live -->
<meta name="robots" content="noindex">
<meta name="theme-color" content="{theme}">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FONTS}" rel="stylesheet">
<link rel="stylesheet" href="styles.css">{pre}
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"Restaurant","name":"Amazonas Restaurant","servesCuisine":["Venezuelan","Latin American"],
 "address":{{"@type":"PostalAddress","streetAddress":"13702 Thermal Dr","addressLocality":"Austin","addressRegion":"TX","postalCode":"78728","addressCountry":"US"}},
 "telephone":"+1-737-775-6901","priceRange":"$","sameAs":["{IG}","https://www.facebook.com/Amazonasrestaurantatx","https://tiktok.com/@amazonasfoodatx"],
 "openingHoursSpecification":[
  {{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"08:00","closes":"21:00"}},
  {{"@type":"OpeningHoursSpecification","dayOfWeek":"Sunday","opens":"09:00","closes":"21:00"}}]}}
</script>
</head>
<body>'''

def nav(page, tone):
    home = '' if page == 'home' else 'index.html'
    links = [('menu', 'menu.html', t('Menú', 'Menu')),
             ('catering', 'catering.html', 'Catering'),
             ('reviews', f'{home}#resenas', t('Reseñas', 'Reviews')),
             ('visit', f'{home}#visita', t('Visítanos', 'Visit'))]
    li = ''.join(f'<li><a href="{h}"{CUR if k == page else ""}>{l}</a></li>' for k, h, l in links)
    dr = ''.join(f'<li><a href="{h}">{l} <span aria-hidden="true">→</span></a></li>' for k, h, l in links)
    return f'''
<header class="nav glass" id="nav" data-tone="{tone}">
  <div class="nav__bar">
    <a href="index.html" class="logo" aria-label="Amazonas, inicio"><span class="logo__name">Amazonas</span><span class="logo__sub">{t('Cocina venezolana · Austin', 'Venezuelan kitchen · Austin')}</span></a>
    <ul class="nav__links">{li}</ul>
    <button class="lang" id="lang" aria-label="Switch language / Cambiar idioma"><span class="es">EN</span><span class="en">ES</span></button>
    <a class="btn btn--primary" href="{ORDER}" {EXT}>{t('Ordenar', 'Order')}</a>
    <button class="nav__toggle" aria-expanded="false" aria-controls="drawer" aria-label="Menu"><span></span><span></span></button>
  </div>
  <div class="nav__drawer" id="drawer"><div><ul>{dr}
    <li><a href="{ORDER}" {EXT}>{t('Ordenar pickup', 'Order pickup')} <span aria-hidden="true">↗</span></a></li></ul></div></div>
</header>'''

DISCLAIMER = t('Concepto no oficial · no es la web oficial de Amazonas', 'Unofficial concept · not the official Amazonas website')

def visit():
    return f'''
  <section class="sec visit on-dark" id="visita" data-tone="light">
    <div class="wrap visit__grid">
      <div class="reveal">
        <p class="eyebrow">{t('Visítanos', 'Visit us')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Te esperamos en <em>Thermal Dr</em>', 'Find us on <em>Thermal Dr</em>')}</h2>
        <h3>{t('Dirección', 'Address')}</h3>
        <address>13702 Thermal Dr<br>Austin, TX 78728</address>
        <h3>{t('Horario', 'Hours')}</h3>
        <ul class="hours" id="hours">
          <li data-days="1,2,3,4,5,6"><span>{t('Lunes – Sábado', 'Monday – Saturday')}</span><span>8am – 9pm</span></li>
          <li data-days="0"><span>{t('Domingo', 'Sunday')}</span><span>9am – 9pm</span></li>
        </ul>
        <div class="btns">
          <a class="btn btn--gold" href="{DIRS}" {EXT}>{t('Cómo llegar', 'Directions')} ↗</a>
          <a class="btn btn--line" href="{TEL}">{PHONE}</a>
        </div>
      </div>
      <div class="map reveal"><iframe title="{t('Mapa', 'Map')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=13702+Thermal+Dr+Austin+TX+78728&amp;z=15&amp;output=embed"></iframe></div>
    </div>
  </section>'''.replace('title="<span class="es">Mapa</span><span class="en">Map</span>"', 'title="Mapa / Map"')

def footer(home=''):
    return f'''
<footer class="site">
  <div class="wrap">
    <div class="foot">
      <div><span class="logo__name">Amazonas</span>
        <p>{t('Cocina venezolana hecha en casa en el norte de Austin. Desayuno, almuerzo, cena y pasapalos.', 'Homemade Venezuelan cooking in North Austin. Breakfast, lunch, dinner and party trays.')}</p></div>
      <div><h4>{t('Visítanos', 'Visit')}</h4><ul>
        <li>13702 Thermal Dr<br>Austin, TX 78728</li><li><a href="{TEL}">{PHONE}</a></li>
        <li>{t('Lun–Sáb 8am–9pm', 'Mon–Sat 8am–9pm')}<br>{t('Dom 9am–9pm', 'Sun 9am–9pm')}</li></ul></div>
      <div><h4>{t('Explora', 'Explore')}</h4><ul>
        <li><a href="menu.html">{t('Menú', 'Menu')}</a></li><li><a href="catering.html">Pasapalos &amp; Catering</a></li>
        <li><a href="{home}#resenas">{t('Reseñas', 'Reviews')}</a></li><li><a href="{ORDER}" {EXT}>{t('Ordenar pickup', 'Order pickup')} ↗</a></li>
        <li><a href="{DELIV}" {EXT}>Delivery ↗</a></li></ul></div>
      <div><h4>{t('Síguenos', 'Follow')}</h4><ul>
        <li><a href="{IG}" {EXT}>Instagram ↗</a></li><li><a href="https://www.facebook.com/Amazonasrestaurantatx" {EXT}>Facebook ↗</a></li>
        <li><a href="https://tiktok.com/@amazonasfoodatx" {EXT}>TikTok ↗</a></li><li><a href="https://amazonaslatinmarket.com/" {EXT}>Latin Market ↗</a></li></ul></div>
    </div>
    <p class="credits">{t('Rediseño conceptual — solo demo, no es la web oficial de Amazonas. Reseñas y textos de historia son de ejemplo.', 'Concept redesign — demo only, not the official Amazonas website. Reviews and story copy are samples.')}
      Placeholder photos from Unsplash by Frederick Medina, Leila Issa, Alexandra Tran, Ana Beatriz, Anastasiia Mitiushova, Griffin Wooldridge, David Foodphototasty, Hybrid Storytellers and Nazym J.</p>
  </div>
</footer>
<nav class="actionbar glass" id="actionbar" aria-label="Quick actions" data-tone="dark">
  <a href="{TEL}">{t('Llamar', 'Call')}</a>
  <a href="{DIRS}" {EXT}>{t('Cómo llegar', 'Directions')}</a>
  <a class="btn--primary" href="{ORDER}" {EXT}>{t('Ordenar', 'Order')}</a>
</nav>
<script src="app.js" defer></script>
</body>
</html>
'''

def faq(items):
    return ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in items)

TRAYS = [('1774971343509-d575ec6bd3af', '50 mini empanadas', t('Bandeja', 'Tray'), '$59.99'),
         ('1619683551918-8479aaa01a94', '50 mini pastelitos', t('Bandeja', 'Tray'), '$59.99'),
         ('1619683551733-90293a10a302', '50 mini tequeños', t('Fritos', 'Fried'), '$49.99'),
         ('1769254870299-338bfd99aabd', t('Mixta 25 + 25', 'Mixed 25 + 25'), t('Empanadas + tequeños', 'Empanadas + tequeños'), '$49.99')]

def trays():
    return ''.join(f'<article class="tray reveal">{img(p, 480, 360, "")}<h3>{n}</h3><p>{d}</p><b>{pr}</b></article>' for p, n, d, pr in TRAYS)

PROMO = f'''
  <div class="promo" role="note"><div class="wrap">
    <span>{t('Lunes a jueves, 2–5pm', 'Monday to Thursday, 2–5pm')}</span><span class="dot"></span>
    <span>{t('Tequeños Jumbo', 'Jumbo tequeños')} <b>$0.99</b></span><span class="dot"></span>
    <span>Pasteles <b>$2.99</b></span><span class="dot"></span><span>{t('Solo en tienda', 'In store only')}</span>
  </div></div>'''

# ---------------------------------------------------------------- index
SLIDES = [
    ('1619683909216-820c3bc64b67', '#d9a441', '#cf9934', '#1f140d', 'dark', 'Arepas',
     t('Arepas <em>rellenas</em>', 'Stuffed <em>arepas</em>'),
     t('Pelúa, pernil, pollo… rellenas hasta el borde y hechas al momento. El sabor de Venezuela en Austin.', 'Shredded beef, pork, chicken — stuffed to the edge and made to order. A taste of Venezuela in Austin.'),
     '$4.99', t('Arepas desde', 'Arepas from')),
    ('1619683551933-0e1c5b572354', '#a63e1e', '#9a3819', '#f6efe3', 'light', 'Tequeños', 'Tequeños',
     t('Queso blanco envuelto en masa y frito hasta quedar dorado. El antojo número uno de toda fiesta.', 'White cheese wrapped in dough and fried golden. The first thing to go at every party.'),
     '$0.99', t('Jumbo · L–J 2–5pm', 'Jumbo · Mon–Thu 2–5pm')),
    ('1619684269835-152b5bcdad79', '#21372a', '#294232', '#f6efe3', 'light', 'Empanadas', 'Empanadas',
     t('Masa de maíz crujiente y rellenos jugosos. Para el desayuno, el almuerzo o el camino.', 'Crisp corn dough and juicy fillings. For breakfast, lunch or the road.'),
     t('Al momento', 'Made to order'), t('Masa de maíz', 'Corn dough')),
    ('1619683551733-90293a10a302', '#b8642a', '#ad5c24', '#f6efe3', 'light', 'Pasapalos', 'Pasapalos',
     t('Mini empanadas, pastelitos y tequeños por bandeja. Tu fiesta, resuelta.', 'Mini empanadas, pastelitos and tequeños by the tray. Your party, sorted.'),
     '$49.99', t('50 mini tequeños', '50 mini tequeños')),
    ('1644753787071-8933b5daed2d', '#3b2418', '#462c1f', '#f6efe3', 'light', 'Desayuno',
     t('Desayuno <em>criollo</em>', 'Venezuelan <em>breakfast</em>'),
     t('Abrimos a las 8am. Una arepa, un cafecito y el día empieza como en casa.', 'Open at 8am. An arepa, a cafecito and the day starts like home.'),
     '8am', t('Lun–Sáb · Dom 9am', 'Mon–Sat · Sun 9am')),
]

def hero():
    copies = plates = words = tags = thumbs = ''
    for k, (pid, bg, deep, fg, tone, word, title, p, tb, ts) in enumerate(SLIDES):
        on = ' is-active' if k == 0 else ''
        tag = 'h1' if k == 0 else 'h2'
        hid = '' if k == 0 else ' aria-hidden="true"'
        copies += f'''
        <article class="copy{on}" data-bg="{bg}" data-deep="{deep}" data-fg="{fg}" data-tone="{tone}"{hid}>
          <{tag} class="dish">{title}</{tag}><p>{p}</p></article>'''
        plates += img(pid, 760, 760, '', 'is-active' if k == 0 else '', eager=(k == 0))
        words += f'<span class="bigword{on}">{word}</span>'
        tags += f'<span class="{on.strip()}"><b>{tb}</b><small>{ts}</small></span>'
        thumbs += f'<button class="thumb" role="tab" aria-current="{"true" if k == 0 else "false"}" aria-label="{word}">{img(pid, 112, 112, "", q=60, eager=(k == 0)).replace(FP, "")}</button>'
    s0 = SLIDES[0]
    return f'''
  <section class="hero" id="hero" data-tone="dark" style="--bg:{s0[1]};--deep:{s0[2]};--fg:{s0[3]}" aria-roledescription="carousel" aria-label="Amazonas">
    <p class="demo-note">{DISCLAIMER}</p>
    <div class="bigwords" aria-hidden="true">{words}</div>
    <div class="wrap hero__grid">
      <div>
        <p class="eyebrow">{t('Cocina venezolana · Austin, TX', 'Venezuelan kitchen · Austin, TX')}</p>
        <div class="stack" aria-live="polite">{copies}
        </div>
        <div class="hero__ctas">
          <a class="btn btn--solid" href="{ORDER}" {EXT}>{t('Ordenar pickup', 'Order pickup')}</a>
          <a class="btn btn--line" href="menu.html">{t('Ver el menú', 'See the menu')}</a>
        </div>
      </div>
      <div class="plate" aria-hidden="true">{plates}<div class="tag">{tags}</div></div>
      <aside class="panel" aria-label="{t('Hoy', 'Today')}">
        <h2>{t('Hoy en Amazonas', 'Today at Amazonas')}</h2>
        <dl>
          <div><dt>{t('Abierto hoy', 'Open today')}</dt><dd id="today-hours">8am – 9pm</dd></div>
          <div><dt>{t('Dónde', 'Where')}</dt><dd>13702 Thermal Dr, Austin</dd></div>
          <div><dt>{t('Servimos', 'Serving')}</dt><dd>{t('Desayuno · Almuerzo · Cena', 'Breakfast · Lunch · Dinner')}</dd></div>
        </dl>
        <a class="btn btn--solid" href="{TEL}">{t('Llamar', 'Call')} {PHONE}</a>
      </aside>
    </div>
    <div class="wrap hero__foot">
      <button class="arrow" data-step="-1" aria-label="Anterior / Previous">←</button>
      <div class="thumbs" role="tablist" aria-label="Platos">{thumbs}</div>
      <button class="arrow" data-step="1" aria-label="Siguiente / Next">→</button>
    </div>
  </section>'''.replace('aria-label="<span class="es">Hoy</span><span class="en">Today</span>"', 'aria-label="Hoy"')

DISHES = [('1619683909099-03814b162136', 'Arepa Pelúa', t('Desde $4.99', 'From $4.99'),
           t('Carne mechada jugosa y queso gouda derretido.', 'Juicy shredded beef and melted gouda.')),
          ('1619684269494-a90a88ba54bf', t('Tequeños Jumbo', 'Jumbo tequeños'), '$0.99*',
           t('El clásico de toda fiesta. *Lun–Jue 2–5pm, en tienda.', 'The star of every party. *Mon–Thu 2–5pm, in store.')),
          ('1619683815335-2b5b130a1baf', t('Pabellón criollo', 'Pabellón plate'), '',
           t('Carne mechada, caraotas negras, arroz y tajadas.', 'Shredded beef, black beans, rice and sweet plantains.')),
          ('1769254870299-338bfd99aabd', 'Empanadas', '',
           t('Masa de maíz, fritas al momento.', 'Corn dough, fried to order.')),
          ('1563336522-c3bd728d3b45', t('Patacón Amazonas', 'Amazonas patacón'), '',
           t('Plátano verde frito con carne, queso y vegetales.', 'Fried green plantain with meat, cheese and veggies.')),
          ('1705537459006-f4acbd93c5a3', 'Amazandwich', '',
           t('Pork belly crujiente en pan fresco con salsa de la casa.', 'Crispy pork belly on fresh bread with house sauce.'))]

def dishes():
    return ''.join(f'''<article class="dcard reveal"><figure>{img(p, 600, 750, "")}</figure>
        <div class="dcard__row"><h3>{n}</h3><span class="price">{pr}</span></div><p>{d}</p></article>''' for p, n, pr, d in DISHES)

REVIEWS = [('M', 'María G.', t('Los tequeños más parecidos a los de Venezuela que he probado en Austin. Crujientes y con queso de verdad.',
                              'The closest tequeños to Venezuela’s I’ve had in Austin. Crispy, with real cheese.')),
           ('J', 'Josh R.', t('Pedimos la bandeja mixta para un cumpleaños en la oficina y no quedó nada. Todo listo a tiempo.',
                             'We got the mixed tray for an office birthday and nothing was left. Ready right on time.')),
           ('D', 'Daniela P.', t('La arepa pelúa es mi desayuno de los sábados. La atención es súper cálida.',
                                'The pelúa arepa is my Saturday breakfast. The service is so warm.'))]

def reviews():
    return ''.join(f'''<figure class="review reveal"><div class="stars" aria-label="5/5">★★★★★</div>
        <blockquote>“{q}”</blockquote>
        <footer><span class="avatar" aria-hidden="true">{a}</span><span><strong>{n}</strong>{t('Reseña de ejemplo', 'Sample review')}</span></footer></figure>''' for a, n, q in REVIEWS)

GALLERY = [('1619684269380-2974defaf857', 'Fritos venezolanos'), ('1619683551667-4bc326abff44', 'Plato venezolano'),
           ('1619683257404-52d9db5fac1e', 'Pan con queso'), ('1619683258003-fa9ccf9ef516', 'Sándwich con queso'),
           ('1619683551459-1cfa31d37b8c', 'Hamburguesa criolla')]

def gallery():
    return ''.join(f'<a href="{IG}" {EXT} aria-label="Instagram: {a}">{img(p, 900 if k == 0 else 480, 900 if k == 0 else 480, a)}</a>'
                   for k, (p, a) in enumerate(GALLERY))

INDEX_FAQ = [
    (t('¿Hacen delivery?', 'Do you deliver?'),
     t(f'Sí. Puedes pedir pickup o delivery desde nuestra <a class="link" href="{ORDER}" {EXT}>página de pedidos</a>.',
       f'Yes. Order pickup or delivery from our <a class="link" href="{ORDER}" {EXT}>online ordering page</a>.')),
    (t('¿A qué hora abren?', 'What are your hours?'),
     t('Lunes a sábado de 8am a 9pm y domingo de 9am a 9pm. Servimos desayuno, almuerzo y cena.', 'Monday to Saturday 8am–9pm, Sunday 9am–9pm. Breakfast, lunch and dinner.')),
    (t('¿Hacen catering para fiestas?', 'Do you cater parties?'),
     t('Sí: bandejas de 50 pasapalos y bandejas para 30, 40 o 50 personas. <a class="link" href="catering.html">Ver catering</a>.',
       'Yes: trays of 50 party bites and trays for 30, 40 or 50 guests. <a class="link" href="catering.html">See catering</a>.')),
    (t('¿Cuándo es la promo de tequeños?', 'When is the tequeño deal?'),
     t('De lunes a jueves, de 2 a 5pm, solo en tienda: tequeños jumbo a $0.99 y pasteles a $2.99.', 'Monday to Thursday, 2–5pm, in store only: jumbo tequeños $0.99 and pasteles $2.99.')),
]

def index():
    s0 = SLIDES[0]
    return head('Amazonas | Venezuelan Kitchen in Austin — Arepas, Tequeños &amp; Catering',
                'Auténtica cocina venezolana en Austin: arepas, tequeños, empanadas, pabellón y pasapalos. Desayuno, almuerzo y cena. 13702 Thermal Dr, Austin TX 78728.',
                s0[1], u(s0[0], 760, 760)) + nav('home', 'dark') + f'''
<main id="top">{hero()}{PROMO}

  <section class="sec intro" data-tone="dark">
    <div class="wrap intro__grid">
      <div class="reveal">
        <p class="eyebrow">{t('Bienvenidos', 'Welcome')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Comida venezolana <em>hecha en casa</em>, todos los días.', 'Venezuelan food, <em>made from scratch</em>, every day.')}</h2>
        <p class="lede" style="margin-top:22px">{t('Del desayuno a la cena: arepas, cachapas, tequeños, pabellón y los pasapalos de siempre, en el norte de Austin.', 'Breakfast to dinner: arepas, cachapas, tequeños, pabellón and the party bites you grew up with, in North Austin.')}</p>
      </div>
      <dl class="facts reveal">
        <div><dt>7</dt><dd>{t('días a la semana', 'days a week')}</dd></div>
        <div><dt>8am</dt><dd>{t('desayuno, lunes a sábado', 'breakfast, Monday to Saturday')}</dd></div>
        <div><dt>2</dt><dd>{t('formas de pedir: pickup y delivery', 'ways to order: pickup and delivery')}</dd></div>
        <div><dt>50</dt><dd>{t('personas con una bandeja de fiesta', 'guests on one party tray')}</dd></div>
      </dl>
    </div>
  </section>

  <section class="sec" id="favoritos" data-tone="dark" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="eyebrow">{t('Los favoritos', 'House favorites')}</p>
          <h2 class="h-l" style="margin-top:18px">{t('Lo que <em>todos</em> piden', 'What <em>everyone</em> orders')}</h2></div>
        <a class="link" href="menu.html">{t('Ver el menú completo', 'See the full menu')} →</a>
      </div>
      <div class="dishes">{dishes()}</div>
    </div>
  </section>

  <section class="sec story" data-tone="dark">
    <div class="wrap story__grid">
      <div class="story__media reveal">{img('1543406991-cb11d14e6714', 640, 800, 'Manos preparando masa', 'main')}{img('1619683257356-41a4fb1dbe87', 420, 420, 'Pastelitos recién horneados', 'inset')}</div>
      <div class="reveal">
        <p class="eyebrow">{t('Nuestra historia', 'Our story')}</p>
        <h2 class="h-l">{t('Un pedacito de <em>Venezuela</em> en Austin', 'A little piece of <em>Venezuela</em> in Austin')}</h2>
        <p>{t('Masa amasada a mano, rellenos que se cocinan despacio y recetas que pasan de una cocina a otra. Así se come en casa, y así cocinamos aquí cada día.',
              'Hand-pressed dough, slow-cooked fillings and recipes handed from one kitchen to the next. That’s how we eat at home, and how we cook here every day.')}</p>
        <p>{t('Y cuando quieras llevarte el sabor, en Amazonas Latin Market encuentras la harina, las maltas y los quesos que extrañas.',
              'And when you want to take the flavor home, Amazonas Latin Market has the flour, maltas and cheeses you miss.')}</p>
        <div class="sign"><span class="note">{t('Texto de ejemplo · se escribe con la historia real del dueño', 'Sample copy · to be written with the owner’s real story')}</span></div>
      </div>
    </div>
  </section>

  <section class="sec xmas on-dark" id="navidad" data-tone="light">
    <div class="wrap">
      <div class="sec-head reveal"><div><p class="eyebrow">{t('Temporada', 'Seasonal')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Menú de <em>Navidad</em> y Año Nuevo', '<em>Christmas</em> &amp; New Year menu')}</h2></div></div>
      <div class="xmas__grid">
        <ul class="xlist reveal">
          <li><span>Hallacas</span><b>$8.99</b></li>
          <li><span>Pan de jamón</span><b>$27</b></li>
          <li><span>{t('Pernil de cerdo', 'Roast pork leg')} / lb</span><b>$18</b></li>
          <li><span>{t('Ensalada de gallina', 'Chicken salad')} / lb</span><b>$12</b></li>
          <li><span>{t('Asado negro', 'Asado negro (braised beef)')} / lb</span><b>$22</b></li>
          <li><span>{t('Quesillo entero', 'Whole quesillo (flan)')}</span><b>$27.99</b></li>
          <li><span>{t('Bandeja de pasapalos (25 + 25)', 'Party tray (25 + 25)')}</span><b>$49.99</b></li>
        </ul>
        <div class="combo reveal">
          <p class="eyebrow">{t('Para compartir', 'To share')}</p>
          <h3>{t('Combo para 6', 'Feast for 6')}</h3>
          <div class="big">$137</div>
          <ul><li>6 hallacas</li><li>{t('2 lb de ensalada de gallina', '2 lb chicken salad')}</li><li>{t('2 lb de pernil', '2 lb roast pork')}</li><li>1 pan de jamón</li></ul>
          <a class="btn btn--primary" href="{TEL}">{t('Pedir al', 'Order at')} {PHONE}</a>
          <p class="fine">{t('Precios sin tax. Disponible por temporada.', 'Prices before tax. Seasonal, while it lasts.')}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec" id="pasapalos" data-tone="dark">
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="eyebrow">Pasapalos &amp; Catering</p>
          <h2 class="h-l" style="margin-top:18px">{t('Tu fiesta, <em>resuelta</em>', 'Your party, <em>sorted</em>')}</h2>
          <p class="lede">{t('Bandejas listas para cumpleaños, la oficina o la reunión familiar.', 'Ready-made trays for birthdays, the office or family get-togethers.')}</p></div>
        <a class="btn btn--line" href="catering.html">{t('Ver catering', 'See catering')} →</a>
      </div>
      <div class="trays">{trays()}</div>
    </div>
  </section>

  <section class="sec story" id="resenas" data-tone="dark">
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="eyebrow">{t('Reseñas', 'Reviews')}</p>
          <h2 class="h-l" style="margin-top:18px">{t('Lo que dicen <em>nuestros clientes</em>', 'What <em>our guests</em> say')}</h2></div>
        <span class="note">{t('Reseñas de ejemplo · se reemplazan con reseñas reales de Google', 'Sample reviews · replaced with real Google reviews')}</span>
      </div>
      <div class="reviews">{reviews()}</div>
    </div>
  </section>

  <section class="sec" data-tone="dark">
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="eyebrow">Instagram</p>
          <h2 class="h-l" style="margin-top:18px">{t('Directo de <em>la cocina</em>', 'Straight from <em>the kitchen</em>')}</h2></div>
        <a class="link" href="{IG}" {EXT}>@amazonasfoodatx ↗</a>
      </div>
      <div class="gallery reveal">{gallery()}</div>
    </div>
  </section>

  <section class="sec faq" data-tone="dark" style="padding-top:0">
    <div class="wrap faq__grid">
      <div class="reveal"><p class="eyebrow">{t('Preguntas', 'Questions')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Bueno <em>saber</em>', 'Good to <em>know</em>')}</h2></div>
      <div class="reveal">{faq(INDEX_FAQ)}</div>
    </div>
  </section>

  <section class="market" data-tone="light">
    <div class="wrap reveal">
      <div><h2 class="h-m">{t('Llévate <em>Venezuela</em> a casa', 'Take <em>Venezuela</em> home')}</h2>
        <p>{t('Harina, maltas, quesos, dulces y todo lo que extrañas, en Amazonas Latin Market.', 'Flour, maltas, cheeses, sweets and everything you miss, at Amazonas Latin Market.')}</p></div>
      <a class="btn btn--line" href="https://amazonaslatinmarket.com/" {EXT}>Amazonas Latin Market ↗</a>
    </div>
  </section>
{visit()}
</main>''' + footer()

# ---------------------------------------------------------------- menu
def mrow(name, desc, price='', pid=None):
    im = img(pid, 168, 168, '') if pid else ''
    return f'<div class="mrow{"" if pid else " mrow--noimg"}">{im}<div><h3>{name}</h3><p>{desc}</p></div><span class="price">{price}</span></div>'

MENU = [
    ('arepas', t('Arepas &amp; cachapas', 'Arepas &amp; cachapas'), t('Hechas al momento, con masa de maíz.', 'Made to order with corn dough.'), [
        mrow('Arepa Pelúa', t('Carne mechada y queso gouda derretido.', 'Shredded beef and melted gouda.'), t('desde $4.99', 'from $4.99'), '1619683909099-03814b162136'),
        mrow(t('Arepas rellenas', 'Stuffed arepas'), t('Pernil, pollo y más rellenos de la casa.', 'Roast pork, chicken and more house fillings.'), t('desde $4.99', 'from $4.99'), '1619683909216-820c3bc64b67'),
        mrow(t('Cachapa con cochino', 'Cachapa with fried pork'), t('Panqueca de maíz dulce, queso y cochino frito crujiente.', 'Sweet corn pancake, cheese and crispy fried pork.'))]),
    ('picar', t('Para picar', 'Snacks'), t('Los antojos de siempre.', 'The cravings you know.'), [
        mrow(t('Tequeños Jumbo', 'Jumbo tequeños'), t('Queso blanco envuelto en masa. Promo lun–jue 2–5pm, en tienda.', 'White cheese wrapped in dough. Deal Mon–Thu 2–5pm, in store.'), '$0.99*', '1619684269494-a90a88ba54bf'),
        mrow('Empanadas', t('Masa de maíz, fritas al momento.', 'Corn dough, fried to order.'), '', '1769254870299-338bfd99aabd'),
        mrow('Pasteles', t('Hojaldre crujiente con relleno salado. Promo lun–jue 2–5pm.', 'Crispy flaky pastry, savory filling. Deal Mon–Thu 2–5pm.'), '$2.99*', '1619683551918-8479aaa01a94')]),
    ('platos', t('Platos', 'Plates'), t('Para el almuerzo y la cena.', 'For lunch and dinner.'), [
        mrow(t('Pabellón criollo', 'Pabellón plate'), t('Carne mechada, caraotas negras, arroz y tajadas.', 'Shredded beef, black beans, rice and sweet plantains.'), '', '1619683815335-2b5b130a1baf'),
        mrow(t('Patacón Amazonas', 'Amazonas patacón'), t('Plátano verde frito con carne, queso y vegetales.', 'Fried green plantain with meat, cheese and veggies.'), '', '1563336522-c3bd728d3b45'),
        mrow('Big Criolla Burger', t('Carne, pollo, vegetales y salsas de la casa.', 'Beef, chicken, veggies and house sauces.'), '', '1586190848861-99aa4a171e90'),
        mrow('Amazandwich', t('Pork belly crujiente en pan fresco con salsa de la casa.', 'Crispy pork belly on fresh bread with house sauce.'), '', '1705537459006-f4acbd93c5a3')]),
    ('navidad', t('Navidad', 'Holidays'), t('Por temporada. Precios sin tax.', 'Seasonal. Prices before tax.'), [
        mrow('Hallacas', t('La reina de la mesa navideña.', 'The star of the Christmas table.'), '$8.99'),
        mrow('Pan de jamón', t('Pan relleno de jamón, aceitunas y pasas.', 'Bread rolled with ham, olives and raisins.'), '$27'),
        mrow(t('Pernil de cerdo', 'Roast pork leg'), t('Por libra.', 'Per pound.'), '$18'),
        mrow(t('Ensalada de gallina', 'Chicken salad'), t('Por libra.', 'Per pound.'), '$12'),
        mrow(t('Asado negro', 'Asado negro'), t('Por libra.', 'Per pound.'), '$22'),
        mrow(t('Quesillo entero', 'Whole quesillo'), t('El flan venezolano.', 'Venezuelan flan.'), '$27.99'),
        mrow(t('Combo para 6', 'Feast for 6'), t('6 hallacas, 2 lb de ensalada de gallina, 2 lb de pernil y 1 pan de jamón.', '6 hallacas, 2 lb chicken salad, 2 lb roast pork and 1 pan de jamón.'), '$137')]),
]

def menu():
    tabs = ''.join(f'<a href="#{k}"{CURT if i == 0 else ""}>{n}</a>' for i, (k, n, _, _) in enumerate(MENU))
    tabs += f'<a href="catering.html">Pasapalos →</a>'
    cats = ''.join(f'''
    <section class="mcat" id="{k}" data-tone="dark"><div class="wrap">
      <div class="mcat__head reveal"><div><h2 class="h-m">{n}</h2><p class="lede">{d}</p></div></div>
      <div class="mlist">{''.join(rows)}</div></div></section>''' for k, n, d, rows in MENU)
    return head('Menú | Amazonas — Venezuelan Kitchen in Austin',
                'Menú de Amazonas: arepas, cachapas, tequeños, empanadas, pabellón, patacón y menú de Navidad. Pickup y delivery en Austin, TX.',
                '#eee2cd') + nav('menu', 'dark') + f'''
<main id="top">
  <section class="page-head" data-tone="dark">
    <div class="wrap page-head__grid">
      <div class="reveal">
        <p class="demo-note">{DISCLAIMER}</p>
        <p class="eyebrow" style="display:flex">{t('Desayuno · Almuerzo · Cena', 'Breakfast · Lunch · Dinner')}</p>
        <h1 class="h-xl" style="margin-top:18px">{t('El <em>menú</em>', 'The <em>menu</em>')}</h1>
        <p class="lede">{t('Todo hecho en casa, como en Venezuela. El menú completo y los precios del día están en nuestra página de pedidos.', 'Everything made from scratch, the Venezuelan way. The full menu and today’s prices are on our ordering page.')}</p>
        <div class="hero__ctas"><a class="btn btn--primary" href="{ORDER}" {EXT}>{t('Ordenar pickup', 'Order pickup')} ↗</a>
          <a class="btn btn--line" href="{DELIV}" {EXT}>Delivery ↗</a></div>
      </div>
      {img('1619683551189-0b60bacb4267', 800, 640, 'Comida venezolana', 'page-head__img reveal', eager=True)}
    </div>
  </section>
  <nav class="tabs" aria-label="{t('Categorías', 'Categories')}"><div class="wrap">{tabs}</div></nav>
  {cats}
  <p class="wrap fine" style="padding:28px 0 var(--sec);color:var(--ink-2)">{t('* Promo de lunes a jueves, 2–5pm, solo en tienda. Precios de referencia, sin tax; confírmalos al ordenar.', '* Deal Monday to Thursday, 2–5pm, in store only. Reference prices before tax; confirm when you order.')}</p>
  <section class="cta-band on-dark" data-tone="light"><div class="wrap reveal">
    <h2 class="h-m">{t('¿Ya sabes qué vas a pedir?', 'Know what you want?')}</h2>
    <div class="btns"><a class="btn btn--gold" href="{ORDER}" {EXT}>{t('Ordenar pickup', 'Order pickup')} ↗</a><a class="btn btn--line" href="{TEL}">{PHONE}</a></div>
  </div></section>
{visit()}
</main>'''.replace('aria-label="<span class="es">Categorías</span><span class="en">Categories</span>"', 'aria-label="Categorías"') + footer('index.html')

# ---------------------------------------------------------------- catering
CATER_FAQ = [
    (t('¿Para cuántas personas alcanza?', 'How many people does it feed?'),
     t('Cada bandeja trae 50 piezas. Para fiestas más grandes hay bandejas de Artisan Finger para 30, 40 y 50 personas.', 'Each tray has 50 pieces. For bigger parties there are Artisan Finger trays for 30, 40 and 50 guests.')),
    (t('¿Puedo combinar pasapalos?', 'Can I mix items?'),
     t('Sí: la bandeja mixta trae 25 mini empanadas y 25 mini tequeños. Para otras combinaciones, escríbenos en el formulario.', 'Yes: the mixed tray has 25 mini empanadas and 25 mini tequeños. For other mixes, tell us in the form.')),
    (t('¿Los precios incluyen tax?', 'Do prices include tax?'),
     t('No, los precios no incluyen tax.', 'No, prices are before tax.')),
]

def catering():
    return head('Pasapalos &amp; Catering | Amazonas — Austin, TX',
                'Bandejas de pasapalos venezolanos en Austin: mini empanadas, mini tequeños, pastelitos y bandejas para 30, 40 y 50 personas.',
                '#eee2cd') + nav('catering', 'dark') + f'''
<main id="top">
  <section class="page-head" data-tone="dark">
    <div class="wrap page-head__grid">
      <div class="reveal">
        <p class="demo-note">{DISCLAIMER}</p>
        <p class="eyebrow" style="display:flex">{t('Cumpleaños · Oficina · Familia', 'Birthdays · Office · Family')}</p>
        <h1 class="h-xl" style="margin-top:18px">Pasapalos <em>&amp; catering</em></h1>
        <p class="lede">{t('Mini empanadas, tequeños y pastelitos por bandeja, listos para que tu fiesta empiece sin estrés.', 'Mini empanadas, tequeños and pastelitos by the tray, ready so your party starts stress-free.')}</p>
        <div class="hero__ctas"><a class="btn btn--primary" href="#pedido">{t('Pedir cotización', 'Request a quote')}</a>
          <a class="btn btn--line" href="{TEL}">{t('Llamar', 'Call')} {PHONE}</a></div>
      </div>
      {img('1774971343509-d575ec6bd3af', 800, 640, 'Bandeja de mini empanadas', 'page-head__img reveal', eager=True)}
    </div>
  </section>

  <section class="sec" data-tone="dark">
    <div class="wrap">
      <div class="sec-head reveal"><div><p class="eyebrow">{t('Bandejas', 'Trays')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Elige tus <em>pasapalos</em>', 'Pick your <em>party bites</em>')}</h2></div>
        <span class="note">{t('Precios sin tax', 'Prices before tax')}</span></div>
      <div class="trays">{trays()}</div>
      <div class="party reveal">
        <div><h3 class="h-m">{t('¿Fiesta <em>grande</em>?', 'Big <em>party</em>?')}</h3>
          <p>{t('Bandejas de Artisan Finger para 30, 40 y 50 personas.', 'Artisan Finger trays for 30, 40 and 50 guests.')}</p></div>
        <div class="btns">
          <a class="btn btn--gold" href="https://artisanfinger.com/product/bandeja-para-30-personas" {EXT}>30 {t('personas', 'guests')} ↗</a>
          <a class="btn btn--gold" href="https://artisanfinger.com/product/bandeja-para-40-personas" {EXT}>40 ↗</a>
          <a class="btn btn--gold" href="https://artisanfinger.com/product/bandeja-para-50-personas" {EXT}>50 ↗</a>
        </div>
      </div>
    </div>
  </section>

  <section class="sec story" data-tone="dark">
    <div class="wrap">
      <div class="sec-head reveal"><div><p class="eyebrow">{t('Cómo funciona', 'How it works')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Tres pasos y <em>a celebrar</em>', 'Three steps, then <em>celebrate</em>')}</h2></div></div>
      <div class="steps">
        <div class="step reveal"><h3>{t('Elige', 'Choose')}</h3><p>{t('Escoge tus bandejas o cuéntanos qué tienes en mente.', 'Pick your trays or tell us what you have in mind.')}</p></div>
        <div class="step reveal"><h3>{t('Cuéntanos', 'Tell us')}</h3><p>{t('Fecha, número de personas y un teléfono para confirmar.', 'Date, number of guests and a phone number to confirm.')}</p></div>
        <div class="step reveal"><h3>{t('Disfruta', 'Enjoy')}</h3><p>{t('Lo preparamos fresco para tu fecha. Tú solo pones la fiesta.', 'We make it fresh for your date. You bring the party.')}</p></div>
      </div>
    </div>
  </section>

  <section class="sec" id="pedido" data-tone="dark">
    <div class="wrap form-wrap">
      <div class="reveal"><p class="eyebrow">{t('Pedido', 'Order')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Pide tu <em>catering</em>', 'Request <em>catering</em>')}</h2>
        <p class="lede" style="margin-top:18px">{t('Envíanos los datos y te confirmamos disponibilidad y precio.', 'Send us the details and we’ll confirm availability and price.')}</p>
        <ul class="contact-list"><li><a href="{TEL}">{PHONE}</a></li><li><a href="mailto:restaurante@amazonaslatinmarket.com">restaurante@amazonaslatinmarket.com</a></li></ul>
      </div>
      <form class="form reveal" id="cater-form">
        <label>{t('Nombre', 'Name')}<input name="name" autocomplete="name" required></label>
        <label>{t('Teléfono', 'Phone')}<input name="phone" type="tel" autocomplete="tel" required></label>
        <label>{t('Fecha', 'Date')}<input name="date" type="date" required></label>
        <label>{t('Personas', 'Guests')}<input name="guests" type="number" min="5" max="500" inputmode="numeric" required></label>
        <label class="full">{t('¿Qué necesitas?', 'What do you need?')}<textarea name="message" data-es="Tequeños, empanadas, pastelitos, hallacas…" data-en="Tequeños, empanadas, pastelitos, hallacas…"></textarea></label>
        <button class="btn btn--primary" type="submit">{t('Enviar pedido', 'Send request')}</button>
        <p class="form-note full">{t('Abre tu app de correo con los datos listos para restaurante@amazonaslatinmarket.com.', 'Opens your email app with the details filled in, addressed to restaurante@amazonaslatinmarket.com.')}</p>
      </form>
    </div>
  </section>

  <section class="sec faq" data-tone="dark" style="padding-top:0">
    <div class="wrap faq__grid">
      <div class="reveal"><p class="eyebrow">{t('Preguntas', 'Questions')}</p>
        <h2 class="h-l" style="margin-top:18px">{t('Sobre el <em>catering</em>', 'About <em>catering</em>')}</h2></div>
      <div class="reveal">{faq(CATER_FAQ)}</div>
    </div>
  </section>
{visit()}
</main>''' + footer('index.html')

for name, fn in [('index.html', index), ('menu.html', menu), ('catering.html', catering)]:
    open(os.path.join(OUT, name), 'w').write(fn())
    print(name, len(fn()))
