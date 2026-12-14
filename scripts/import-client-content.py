"""Import only explicitly selected public content; consent/reference files never enter public/."""
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from PIL import Image, ImageOps
import json, re, shutil, subprocess, tempfile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'resources' / 'ChildFund Cambodia Website Rebuilding'
CONTENT = SOURCE / 'Content for Website'
OUT = ROOT / 'public' / 'content'
OUT.mkdir(parents=True, exist_ok=True)
Image.MAX_IMAGE_PIXELS = 300_000_000  # Supplied print-resolution logos; output is always bounded below.
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

def paragraphs(path):
    with ZipFile(path) as z:
        root = ET.fromstring(z.read('word/document.xml'))
        return [s for p in root.findall('.//w:body//w:p', NS) if (s := ''.join(t.text or '' for t in p.findall('.//w:t', NS)).strip())]

def photo(path, name, alt, max_size=1800):
    if any('consent' in p.lower() for p in path.parts):
        raise ValueError('Consent documents cannot be public media')
    im = Image.open(path)
    im.draft('RGB', (max_size, max_size))
    im = ImageOps.exif_transpose(im)
    im.thumbnail((max_size, max_size))
    if im.mode not in ('RGB', 'RGBA'): im = im.convert('RGBA' if 'transparency' in im.info else 'RGB')
    # Encode clean derivatives without EXIF, XMP, source names or location metadata.
    clean = Image.new(im.mode, im.size)
    clean.paste(im)
    clean.save(OUT / (name + '.webp'), 'WEBP', quality=88, method=6)
    return {'src': '/content/' + name + '.webp', 'alt': alt, 'width': im.width, 'height': im.height}

imgs = CONTENT / 'Images for website'
main = imgs / 'Content images'
images = {
    'home': photo(main / 'KH10-005 - Sreynon #2.jpg', 'home-hero', 'A child taking part in an inclusive learning activity'),
    'mission': photo(main / 'KH10-005 - Sreynon and her father.jpg', 'our-mission', 'A child and her father spending time together'),
    'values': photo(main / 'KH10-005 - Sreynon and her friend.jpg', 'our-values', 'Two children learning together'),
    'alliance': photo(main / 'Back shot of 2 students.jpg', 'our-alliance', 'Two students walking together'),
    'programmes': photo(main / 'KH10-005 - Lamheang #1.jpg', 'our-programmes', 'A child participating in an education programme'),
}
images['logo'] = photo(SOURCE / 'ChildFund Logo' / 'ChildFund Cambodia Logo_CMYK_White_Yellow.png', 'logo-cambodia', 'ChildFund Cambodia', 900)

feedback = paragraphs(CONTENT / 'Website Feedback and Content_sent.docx')
def section(number):
    start = feedback.index('#' + str(number)) + 1
    end = next((i for i in range(start,len(feedback)) if re.fullmatch(r'#\d+',feedback[i])),len(feedback))
    return feedback[start:end]
intro = [p for p in section(3) if p.startswith(('ChildFund Cambodia', 'ChildFund Australia'))]
# The document conflicts on the number of Alliance members. Keep the agreed statement without that count.
intro = [p.replace('a global network of 10 organizations', 'a global network of organisations') for p in intro]
values=[]
for key in ['RESPECT','INTEGRITY','COLLABORATION','EMPOWERMENT','CHANGE','EXCELLENCE']:
    lines=section(5); i=lines.index(key)+1
    end=next((j for j in range(i,len(lines)) if lines[j] in ['RESPECT','INTEGRITY','COLLABORATION','EMPOWERMENT','CHANGE','EXCELLENCE']),len(lines))
    values.append({'title':key.title(),'items':lines[i:end]})
education=[p for p in section(23) if p.startswith(('ChildFund Cambodia','Working in partnership'))]
protection=section(27)
protection=protection[protection.index('Child Protection')+1:]
protection_domains=[
    'Capacity of family', 'Capable and coordinated services',
    'Links between national systems and communities',
    'Child and community-led prevention and response',
    'Policy and legislation', 'Data and evidence',
    'Mobilising adequate resourcing', 'Social norms and practices',
]
theory=next(p for p in section(15) if p.startswith('Our Theory of Change'))
strategy=[p for p in section(16) if p.startswith(('Our Theory','Enabling','Advancing','Sustainable'))]
partner_intro=next(p for p in section(19) if p.startswith('Description to be revised:')).split(': ',1)[1]

story_specs=[
 ('FY2023-24/KH06-042','capacity-building-child-protection','Child Protection','Training and support help a community leader strengthen child protection and positive parenting.','Kratie'),
 ('FY2024-25/KH10-005','an-inclusive-school-for-every-child','Education','Community action transforms a school into a safer, more inclusive place for every child to learn.','Battambang'),
 ('FY2025-26/KH01-094','a-core-father-inspires-change','Education','One father discovers how care, play and everyday learning can create change at home and in the community.','Kratie'),
 ('FY2025-26/KH06-042','children-enjoy-their-childhood','Child Protection','A children’s group helps a young person build confidence, understand her rights and support her peers.','Kratie'),
 ('FY2025-26/KH06-045_1','from-farmer-to-child-protection-champion','Child Protection','A community social worker gains the skills and confidence to support children and families.','Battambang'),
 ('FY2025-26/KH06-045_2','a-journey-to-a-safer-community','Child Protection','A youth volunteer helps children develop the knowledge and confidence to protect themselves.','Battambang'),
 ('FY2025-26/KH10-005','when-a-teacher-leads','Education','A preschool teacher brings families together to create better learning opportunities for young children.','Battambang'),
 ('FY2025-26/RO02-006-02','learning-to-stay-safe-online','Child Protection','Through Swipe Safe, a young facilitator helps children and parents build safer digital lives.','Prey Veng'),
]
stories=[]
for folder,slug,sector,excerpt,province in story_specs:
    source=CONTENT/'Change stories'/folder
    doc=next(source.glob('*.docx')); lines=paragraphs(doc)
    files=sorted(p for p in source.rglob('*') if p.suffix.lower() in ['.jpg','.jpeg','.png'] and not any('consent' in part.lower() for part in p.parts))
    gallery=[photo(p,f'{slug}-{i+1}',f'{sector} activities with children and community members in {province}',1600) for i,p in enumerate(files)]
    stories.append({'id':slug,'slug':slug,'locale':'en','title':lines[0],'body':lines[1:],'excerpt':excerpt,'sector':sector,'province':province,'fiscalYear':folder.split('/')[0].replace('FY',''),'publishedAt':None,'image':gallery[0], 'gallery':gallery,'source':'ChildFund Cambodia'})
stories.reverse()

team=[]
for i,(key,name,role) in enumerate([
 ('Boramey','Boramey Hun','Country Director'),('Bunnarom','Bunnarom Long','Finance Team Lead'),('Hok','Hok Eng','Child Protection Sector Lead'),('Nim','Nim Noun','Education Sector Lead'),('Soriya','SoriyaRasmey Sunn','Sponsorship Relations Team Lead')]):
    p=next((imgs/'SLT photo').glob(key+'*'))
    team.append({'name':name,'role':role,'photo':photo(p,'team-'+str(i+1),name,900)})

partner_data=[
 ('current','KHEN','Khmer NGO for Education','https://www.facebook.com/KhmerNGOforEducationKHEN/'),
 ('current','CAD',"Children’s Action for Development",'https://www.cadcambodia.org/'),
 ('current','OEC','Operation Enfants du Cambodge','https://oecbtb.org/index.php'),
 ('current','KAFDOC','Khmer Association for Development of Countryside','https://www.kafdoc.org/'),
 ('current','WP','Wathnakpheap','https://wathnakpheap.org/'),
 ('current','WOMEN','Women Organisation for Modern Economy and Nursing','https://womencambodia.org/'),
 ('current','CRDT','Cambodian Rural Development Team','https://www.crdt.org.kh/'),
 ('past','KAPE','Kampuchea Action for Primary Education','https://kapekh.org/en'),
 ('past','LWD','Lutheran Hope Cambodia Organization (formerly Life With Dignity)','https://lhco.org.kh/about-us-3/'),
 ('past','CCPCR','Cambodia Center for the Protection of Children’s Rights','http://www.ccpcr.org.kh/'),
 ('past','KMR','Komar Rikreay Association','https://komarrikreaycambodia.wordpress.com/'),
 ('past','CDPO',"Cambodian Disabled People’s Organisation",'https://www.cdpo.org/en/home'),
 ('past','NRD','Northeastern Rural Development','https://www.facebook.com/NRDsak.sivin/'),
 ('past','SSO','Santisena Organization','https://www.facebook.com/Santisenaorganization'),
 ('past','TFC','Teach For Cambodia','https://www.teachforcambodia.org/'),
]
partners=[]
for group,abbr,name,url in partner_data:
    candidates=list((imgs/'NGO Partner Logos'/('Current Partners' if group=='current' else 'Former Partners')).glob(abbr+'*'))
    p=candidates[0] if candidates else ROOT/'scripts/fallback-logos/ccpcr.png'
    partners.append({'group':group,'shortName':abbr,'name':name,'url':url,'logo':photo(p,'partner-'+abbr.lower(),name+' logo',600)})
government=[]
for abbr,name in [('MoFA','Ministry of Foreign Affairs and International Cooperation'),('MoEYS','Ministry of Education, Youth and Sport'),('MoI','Ministry of Interior'),('MoSVY','Ministry of Social Affairs, Veterans and Youth Rehabilitation'),('MoWA','Ministry of Women’s Affairs'),('NCCT','National Committee for Counter Trafficking'),('NCDM','National Committee for Disaster Management'),('CNCC','Cambodian National Council for Children'),('MoPT','Ministry of Post and Telecommunications'),('NISA','National Institute of Social Affairs')]:
    # The supplied MoEYS JPG contains a visible checkerboard; use the clean logo from the old site.
    p=ROOT/'scripts/fallback-logos/moeys.png' if abbr=='MoEYS' else next((imgs/'Government Partner Logos').glob(abbr+' *'))
    government.append({'name':name,'logo':photo(p,'government-'+abbr.lower(),name+' logo',600)})
donors=[]
for abbr,name,pattern in [('australian-aid','Australian Aid','Australian*'),('chorogusan','ChorogUsan for Children','Chorog*'),('koica','Korea International Cooperation Agency (KOICA)','KOICA*'),('uefplm','Un Enfant par la Main',None)]:
    p=next((imgs/'Donor Logos').glob(pattern)) if pattern else ROOT/'scripts/fallback-logos/unenfant_parlamain.png'
    donors.append({'name':name,'logo':photo(p,'donor-'+abbr,name+' logo',700)})
reports=[]
for fy,period in [('25','2024–25'),('24','2023–24')]:
    p=CONTENT/'Publications/Annual Reports'/f'Cambodia Annual Report FY{fy}_Final.pdf'
    name=f'annual-report-{fy}.pdf';shutil.copyfile(p,OUT/name)
    with tempfile.TemporaryDirectory() as tmp:
        cover_stem=Path(tmp)/'cover'
        subprocess.run(['pdftoppm','-f','1','-singlefile','-scale-to','1100','-png',str(p),str(cover_stem)],check=True,stdout=subprocess.DEVNULL)
        cover=photo(cover_stem.with_suffix('.png'),'report-'+fy,'Cambodia Annual Report '+period,1100)
    reports.append({'title':'Cambodia Annual Report','period':period,'locale':'en','file':'/content/'+name,'size':p.stat().st_size,'cover':cover})

data={'locale':'en','images':images,'intro':intro,'values':values,'education':education,'protection':protection,'protectionDomains':protection_domains,'theory':theory,'strategy':strategy,'partnerIntro':partner_intro,'stories':stories,'team':team,'partners':partners,'government':government,'donors':donors,'reports':reports}
target=ROOT/'app/data/client-content.json';target.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Imported {len(stories)} stories, {len(reports)} reports, {len(team)} team members, {len(partners)} NGO partners, {len(government)} government partners and {len(donors)} donors.')
print('Only selected images and annual-report PDFs were copied. Consent files remain outside the website.')
