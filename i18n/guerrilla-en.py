#!/usr/bin/env python3
"""Genera /guerrilla-grazing.html (EN) desde /ca/guerrilla-grazing.html (CA es el original).
   No editar el EN a mano: cambiar el CA, añadir aquí la traducción y ejecutar:  python3 i18n/guerrilla-en.py
   Falla si una frase de la lista ya no está en el CA, y avisa de los textos sin traducir."""
import os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
MAIL_CA = re.compile(r'mailto:info@fim\.eco\?subject=Soci%20fundador[^"]*')
MAIL_EN = ('mailto:info@fim.eco?subject=Founding%20partner%20of%20Guerrilla%20Grazing&amp;body=Hello%2C%0A%0A'
           'I%20would%20like%20to%20talk%20about%20supporting%20the%20launch%20of%20Guerrilla%20Grazing.%0A%0A'
           'Full%20name%3A%0APhone%3A%0A')
T = [
# cabecera
('Ajuda a protegir Deià del foc amb un ramat. Volem recaptar 100.000 €: fes una donació puntual o fes-te soci fundador.', 'Help protect Deià from fire with a grazing flock. We’re raising €100,000: make a one-off donation or become a founding partner.'),
('Guerrilla Grazing: regala tallafocs vius a Deià', 'Guerrilla Grazing: give Deià living firebreaks'),
('Ovelles del ramat entre oliveres, a Deià', 'Sheep from the flock among olive trees in Deià'),
('content="ca_ES"', 'content="en_GB"'),
# portada
('Aquestes festes, regala tallafocs vius a Deià.', 'This festive season, give Deià living firebreaks.'),
('<strong>Torna una mica al lloc que tant ens dona.</strong> Na Jule i n’Àngel surten cada dia amb el ramat i mantenen pasturats els tallafocs de Deià. Ajuda’ls a protegir el lloc que estimes i a regenerar-ne el paisatge.', '<strong>Give something back to the place that gives us so much.</strong> Jule and Àngel are out there every day, caring for the flock and keeping Deià’s firebreaks grazed. Help them protect the place you love and regenerate its landscape.'),
('Volem recaptar <strong>100.000 €</strong> per fer realitat aquest projecte. Fes una donació puntual o fes-te soci fundador.', 'We’re raising <strong>€100,000</strong> to bring this project to life. Make a one-off donation or become a founding partner and help make this vision a reality.'),
('>Fes una donació puntual</a>', '>Make a one-off donation</a>'),
('>Fes-te soci fundador<', '>Become a founding partner<'),
('aria-label="Comparteix"', 'aria-label="Share"'),
('Ovelles del ramat amb collar, juntes entre oliveres, mirant a la càmera', 'Sheep from the flock wearing collars, gathered among olive trees, looking at the camera'),
('Ovelles del ramat entre oliveres', 'Sheep from the flock among olive trees'),
# prevención
('La prevenció del foc comença <em>abans de les flames</em>', 'Fire prevention starts <em>before the flames</em>'),
('Un tallafoc només protegeix si es manté net, temporada rere temporada.', 'A firebreak only protects if it is kept clear, season after season.'),
('Flames d’un incendi de nit darrere un arbre', 'Flames from a wildfire at night behind a tree'),
('Imatge il·lustrativa d’un incendi', 'Illustrative image of a wildfire'),
# vídeo
('El projecte en vídeo', 'The project on video'),
('Àngel i Jule <em>ho expliquen</em>', 'Àngel and Jule <em>explain it</em>'),
('Mira el vídeo · 1:40', 'Watch the video · 1:40'),
('Vídeo de Guerrilla Grazing', 'Guerrilla Grazing video'),
# objetivo
('>L’objectiu<', '>The goal<'),
('100.000 € per posar en marxa <em>Guerrilla Grazing a Deià</em>', '€100,000 to launch <em>Guerrilla Grazing in Deià</em>'),
('Serviran per pagar les hores de pastoreig, els collars GPS, la compra de més animals, les tanques, els suplements d’alimentació i la creació i el manteniment de les instal·lacions. Necessitam moltes donacions petites i també unes quantes de grans.', 'The money will pay for shepherding hours, GPS collars, more animals, fencing, feed supplements, and building and maintaining the facilities. We need many small donations, and a few large ones too.'),
('>Fes una donació<', '>Make a donation<'),
('Si Deià ocupa un lloc especial dins el teu cor, ens agradaria saber què t’hi uneix. Comença amb una conversa amb en Joe Holles de Peyer, que, juntament amb altres persones, va ajudar a inspirar i posar en marxa Regenera Deià. Coneix el ramat i la gent que el cuida, passa temps a la terra amb na Jule o n’Àngel quan puguin, i segueix la feina al llarg de les estacions. Plegats podem explorar què t’agradaria ajudar a fer possible aquí.', 'If Deià holds a special place in your heart, we’d love to hear what connects you to it. Start with a conversation with Joe Holles de Peyer, who, alongside others, helped inspire and launch Regenera Deià. Get to know the flock and the people who care for it, spend time on the land with Jule or Àngel when they can, and follow the work through the seasons. Together we can explore what you’d love to help make possible here.'),
('href="/ca/contact">Vull ser soci fundador<', 'href="/contact">I want to be a founding partner<'),
# donación
('Ovelles del ramat a contrallum, una mira a la càmera', 'Backlit sheep from the flock, one looking at the camera'),
('Ovelles del ramat, a contrallum', 'Sheep from the flock, backlit'),
('Fes un regal <em>al ramat</em>', 'Give a gift <em>to the flock</em>'),
('<strong id="adr-goal-raised">0 €</strong> <span id="adr-goal-of">de l\'objectiu</span>', '<strong id="adr-goal-raised">€0</strong> <span id="adr-goal-of">of the goal</span>'),
("Progrés de l'objectiu de recaptació", 'Fundraising progress'),
('Quantitats i regals', 'Amounts and gifts'),
('>50 €<', '>€50<'), ('>100 €<', '>€100<'), ('>500 €<', '>€500<'),
('>Dona 50 €<', '>Give €50<'), ('>Dona 100 €<', '>Give €100<'), ('>Dona 500 €<', '>Give €500<'),
('>Diploma<', '>Certificate<'), ('>Xotet<', '>Little lamb<'), ('>Sortida amb el ramat<', '>Walk with the flock<'),
('Diploma digital de donació', 'Digital donation certificate'), ('El reps per correu electrònic', 'Sent to you by email'),
('Ajudes a mantenir pasturats els tallafocs de Deià', 'You help keep Deià’s firebreaks grazed'),
('Un xotet fet a mà per na Jule', 'A little lamb handmade by Jule'), ('Fet amb llana del ramat', 'Made with wool from the flock'),
('Per al teu arbre o per a ca teva', 'For your tree or your home'),
('Una sortida de pastura amb el ramat', 'A grazing walk with the flock'), ('Acompanyat d’un dels pastors', 'Alongside one of the shepherds'),
('Xotet de llana fet a mà per penjar', 'Handmade woollen little lamb to hang'), ('Xotet fet a mà per na Jule', 'Little lamb handmade by Jule'),
('>Socis fundadors<', '>Founding partners<'), ('Fes-te <em>soci fundador</em>', 'Become a <em>founding partner</em>'),
('Cada donació ajuda na Jule i n’Àngel a cuidar el ramat que manté pasturats els tallafocs de Deià. Tria una quantitat i, com a agraïment, rebràs un record del projecte.', 'Every donation helps Jule and Àngel care for the flock that keeps Deià’s firebreaks grazed. Choose an amount and, as a thank-you, you’ll receive a keepsake from the project.'),
('>Fes una donació d’un altre import<', '>Donate another amount<'), ('Dona el que puguis', 'Give what you can'), ('>Suggerida<', '>Suggested<'),
('Na Jule fa cada xotet a mà amb llana del ramat: un petit record del teu vincle amb Deià i amb el paisatge que ajudes a protegir.', 'Jule makes each little lamb by hand using wool from the flock: a keepsake to celebrate your connection to Deià and the landscape you’re helping to protect.'),
('Tots els donants reben un diploma digital per correu electrònic.', 'Every donor receives a digital certificate by email.'),
('Recollida dels xotets a l’oficina, a Deià: 23 o 24 de desembre, 31 de desembre i 5 de gener, cap a les 19 h.', 'Collect your little lamb at the office in Deià: 23 or 24 December, 31 December and 5 January, around 7 pm.'),
('Campanya oberta fins al 6 de gener, dia de Reis.', 'Campaign open until 6 January, Three Kings’ Day.'),
('video-web-ca2.mp4', 'video-web-en.mp4'),
('Les donacions les rep FIM (Fundació Iniciatives de la Mediterrània) i poden tenir deducció fiscal, segons cada cas. Aboca Verds és l’única beneficiària dels donatius a Guerrilla Grazing.', 'Donations are received by FIM (Fundació Iniciatives de la Mediterrània) and may be tax-deductible, depending on each case. Aboca Verds is the sole beneficiary of donations to Guerrilla Grazing.'),
# apadrinar
('>Pròximament<', '>Coming soon<'),
('Apadrina un animal. <em>Ajuda a protegir Deià del foc.</em>', 'Sponsor an animal. <em>Help protect Deià from fire.</em>'),
('És el pròxim projecte: podràs <span class="o">acompanyar un animal del ramat</span> i <span class="g">ajudar a pagar-ne la cura i el collar GPS.</span>', 'It’s the next project: you will be able to <span class="o">follow an animal from the flock</span> and <span class="g">help pay for its care and GPS collar.</span>'),
('Mapa GPS del ramat', 'GPS map of the flock'), ('Foto i notícies cada mes', 'Photo and news every month'), ('Visita al ramat', 'Visit to the flock'),
('Ovella amb collar que mira a la càmera', 'Sheep with a collar looking at the camera'),
('Ovella de cara fosca davant unes oliveres', 'Dark-faced sheep in front of olive trees'),
('Cap d’una ovella de perfil, entre el ramat', 'Head of a sheep in profile, among the flock'),
('Ovella amb collar mirant a la càmera a contrallum', 'Backlit sheep with a collar looking at the camera'),
('Ovella amb collar dreta davant una paret seca', 'Sheep with a collar standing in front of a dry-stone wall'),
('Ovella amb collar que mira de front davant una olivera', 'Sheep with a collar facing the camera in front of an olive tree'),
('Ovella amb collar mirant de front sobre l’encenall', 'Sheep with a collar facing the camera, standing on wood shavings'),
('Cabra blanca i negra amb la boca oberta', 'Black and white goat with its mouth open'),
('Cabra marró que menja una fulla', 'Brown goat eating a leaf'),
('Ovella roja mallorquina · 1 any', 'Mallorcan red sheep · 1 year old'),
('Ovella roja mallorquina', 'Mallorcan red sheep'),
('Cabra payoya · 2 anys', 'Payoya goat · 2 years old'),
('També forma part del ramat na Margalida, d’1 any.', 'Margalida, 1 year old, is also part of the flock.'),
# cifra
('>Per què amb ramat<', '>Why a flock<'),
('més barat mantenir tallafocs amb ramat que desbrossar a màquina.', 'cheaper to maintain firebreaks with a flock than to clear them by machine.'),
('Font: programa RAPCA (Andalusia), Varela et al., 2018. Estalvi mitjà a Andalusia; no és una previsió per a Deià.', 'Source: RAPCA programme (Andalusia), Varela et al., 2018. Average saving in Andalusia; not a forecast for Deià.'),
# retornos
('Alguns dels nostres millors bombers tenen quatre potes', 'Some of our best firefighters have four legs'),
('Un ramat, <em>quatre retorns</em>', 'One flock, <em>four returns</em>'),
('Guerrilla Grazing torna animals a zones prioritàries per controlar el rebrot, mantenir els tallafocs i ajudar a recuperar el mosaic productiu de Deià.', 'Guerrilla Grazing brings animals back to priority areas to control regrowth, maintain firebreaks and help restore Deià’s productive mosaic.'),
('Resiliència davant el foc', 'Fire resilience'), ('Tallafocs estratègics amb manco rebrot.', 'Strategic firebreaks with less regrowth.'),
('Salut de la terra', 'Land health'), ('Un paisatge mediterrani variat i cuidat.', 'A varied, well-tended Mediterranean landscape.'),
('Feina rural', 'Rural work'), ('Feina remunerada de pastor i de cura del territori.', 'Paid work in shepherding and land care.'),
('<h3>Comunitat</h3>', '<h3>Community</h3>'), ('Veïns, escoles i visitants connecten de nou amb el territori.', 'Residents, schools and visitors reconnect with the land.'),
('Llegeix-ne més (en anglès)', 'Read more'),
# cómo
('>Com funciona<', '>How it works<'), ('Com es fa un <em>tallafoc viu</em>', 'How to make a <em>living firebreak</em>'),
('1. Planificar', '1. Plan'), ('Regenera Deià tria les zones estratègiques amb propietaris, institucions i socis forestals.', 'Regenera Deià selects strategic areas with landowners, institutions and forestry partners.'),
('2. Obrir', '2. Open'), ('Amb fons públics i privats es recuperen antigues terres de conreu per crear tallafocs.', 'Public and private funds are used to recover former farmland and create firebreaks.'),
('3. Pasturar', '3. Graze'), ('Aboca Verds porta els ramats sobre el terreny, amb bones pràctiques de maneig i benestar animal.', 'Aboca Verds runs the flocks on the ground, with good handling and animal welfare practices.'),
('4. Mantenir', '4. Maintain'), ('Visites repetides, seguiment de resultats i informes de la terra gestionada.', 'Repeat visits, monitoring of results and reports on the land managed.'),
('Avui: 3 hectàrees i 10 ovelles. Escenari orientatiu a l’any 3: 93 hectàrees i 186 ovelles. No és un compromís: depèn dels propietaris, de la capacitat del territori i del benestar del ramat.', 'Today: 3 hectares and 10 sheep. Indicative scenario for year 3: 93 hectares and 186 sheep. This is not a commitment: it depends on landowners, the capacity of the land and the welfare of the flock.'),
# tierra
('La terra que hem heretat', 'The land we have inherited'),
('Quan vàrem deixar de treballar la terra, <em>vàrem perdre protecció</em>', 'When we stopped working the land, <em>we lost protection</em>'),
('Durant segles, marjades, olivars, pastures i boscos gestionats formaren un mosaic que limitava la vegetació combustible. Avui grans zones estan menys cuidades.', 'For centuries, terraces, olive groves, pastures and managed woodland formed a mosaic that limited flammable vegetation. Today, large areas are less cared for.'),
('Terra gestionada', 'Managed land'), ('Pastura, conreu i gestió forestal mantenen un paisatge variat.', 'Grazing, farming and forest management keep the landscape varied.'),
('<h3>Abandonament</h3>', '<h3>Abandonment</h3>'), ('Els usos decauen i la vegetació torna a bancals i marjades.', 'Land uses decline and vegetation returns to the terraces.'),
('Combustible continu', 'Continuous fuel'), ('La vegetació contínua ajuda el foc a travessar el paisatge.', 'Continuous vegetation helps fire cross the landscape.'),
('Joe Holles a Última Hora (en castellà)', 'Joe Holles in Última Hora (in Spanish)'),
# en marcha
('A les finques de Deià', 'On the estates of Deià'), ('El ramat, <em>en marxa</em>', 'The flock, <em>on the move</em>'),
('El ramat, vídeo a Instagram de Regenera Deià', 'The flock, Regenera Deià video on Instagram'),
('Vídeos publicats a Instagram per Regenera Deià i Aboca Verds.', 'Videos posted on Instagram by Regenera Deià and Aboca Verds.'),
('Pasturatge rotacional, vídeo a Instagram de Regenera Deià i Aboca Verds', 'Rotational grazing, Regenera Deià and Aboca Verds video on Instagram'),
("Voluntaris duen les ovelles al tallafoc, vídeo a Instagram d'Aboca Verds", 'Volunteers move the sheep to the firebreak, Aboca Verds video on Instagram'),
# dinero
('Llançament · prioritat: 100.000 €', 'Launch · priority: €100,000'), ('On van <em>els doblers</em>', 'Where <em>the money goes</em>'),
('És l’assignació filantròpica per arrencar el projecte. No cobreix tot el cost de tres anys.', 'This is the philanthropic allocation to start the project. It does not cover the full three-year cost.'),
('50 % · Persones', '50% · People'), ('Sous i cost laboral de les hores de pastor.', 'Wages and employment costs for shepherding hours.'),
('30 % · Infraestructura', '30% · Infrastructure'), ('Collars GPS, tanques, transport i logística.', 'GPS collars, fencing, transport and logistics.'),
('15 % · Animals', '15% · Animals'), ('Adquisició del ramat, cura, alimentació i benestar.', 'Buying the flock, care, feed and welfare.'),
('5 % · Comunicació i comptes', '5% · Communication and accounts'), ('Seguiment, informes de camp i comunicació.', 'Monitoring, field reports and communication.'),
('El repartiment definitiu i el pressupost salarial detallat es publicaran abans de tancar compromisos.', 'The final breakdown and the detailed wage budget will be published before commitments are closed.'),
# gracias
# quién
# compartir
('Fes córrer la veu', 'Spread the word'), ('Comparteix el <em>ramat</em>', 'Share the <em>flock</em>'),
('Cada missatge pot dur una donació, petita o gran.', 'Every message can bring a donation, small or large.'),
('        Comparteix\n', '        Share\n'), ('Envia per WhatsApp', 'Send via WhatsApp'), ('Copia l’enllaç', 'Copy link'),
]
def seg(t, tag):
    a = t.index('<' + tag); return t[a:t.index('</' + tag + '>') + len(tag) + 3]
s = open('ca/guerrilla-grazing.html').read()
en = open('donate.html').read()
for tag in ('nav', 'footer'): s = s.replace(seg(s, tag), seg(en, tag), 1)
s = re.sub(r'<!--(?! (?:Start|End)).*?-->', '', s, flags=re.S)
for a, b in T:
    if a not in s: sys.exit('No está en el CA: ' + a)
    s = s.replace(a, b)
s = MAIL_CA.sub(MAIL_EN, s)
s = re.sub(r'https://wa\.me/\?text=[^"]*', 'https://wa.me/', s)  # lo rellena el JS
s = s.replace('lang="ca"><head>', 'lang="en"><head>', 1).replace('"../', '"').replace("'../", "'").replace(', ../', ', ').replace('(../', '(')
s = s.replace('https://regeneradeia.com/ca/guerrilla-grazing"', 'https://regeneradeia.com/guerrilla-grazing"')
open('guerrilla-grazing.html', 'w').write(s)
m = s[s.index('<main'):s.index('</main>')]
txt = re.findall(r'(?:alt|aria-label|title)="([^"]+)"', m) + re.sub(r'<[^>]+>', '|', m).split('|')
sosp = [t.strip() for t in txt if re.search(r"\b(el|els|les|amb|per|una|del|dels|i|ramat|és)\b|·l|ç", t)]
print('Posibles textos sin traducir:', sosp or 'ninguno'); print('rutas ../ restantes:', s.count('../'))
