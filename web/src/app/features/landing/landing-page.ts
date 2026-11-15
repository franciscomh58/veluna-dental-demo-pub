import {afterNextRender,ChangeDetectionStrategy,Component,DestroyRef,ElementRef,inject,signal} from '@angular/core';
import {PatientGuide} from '../patient-guide/patient-guide.component';
import {interests,InterestId} from '../patient-guide/guide-options';
import {services,products} from './data/site-content';
const generalDraft='Hola, me gustaría solicitar una valoración dental. ¿Qué debo tener en cuenta para una primera visita?';
@Component({selector:'app-landing-page',imports:[PatientGuide],changeDetection:ChangeDetectionStrategy.Eager,templateUrl:'./landing-page.html',styleUrls:['../../../../public/styles/veluna-motion.css','./landing-page.css']})
export class LandingPage {
 private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
 private readonly destroyRef = inject(DestroyRef);
 private photoObserver?: IntersectionObserver;
 private readonly visiblePhotos = new WeakSet<Element>();
 constructor() {
  afterNextRender(() => {
   this.principlesReady.set(true);
   if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   const host = this.host.nativeElement;
   const heading = host.querySelector('.services-intro h2')!;
   const waiting = new WeakSet<HTMLImageElement>();
   const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
     if (!entry.isIntersecting) continue;
     const image = entry.target as HTMLImageElement;
     if (image.tagName === 'IMG' && image.complete && !image.naturalWidth) {
      image.classList.remove('veluna-motion-pending');
      observer.unobserve(image);
      continue;
     }
     if (image.tagName === 'IMG' && !image.complete) {
      if (!waiting.has(image)) {
       waiting.add(image);
       image.addEventListener('load', () => {
        if (!this.destroyRef.destroyed && (!image.closest('.principle-scenes') || image === host.querySelectorAll('.principle-scenes article img')[this.principleIndex()])) { observer.unobserve(image); observer.observe(image); }
       }, { once: true });
      }
      continue;
     }
     if (image.closest('.principle-scenes') && !image.closest('article.active')) continue;
     entry.target.classList.remove('veluna-motion-pending');
     entry.target.classList.add(entry.target === heading ? 'veluna-motion-rise' : 'veluna-motion-photo');
     observer.unobserve(entry.target);
    }
   }, { threshold: .2 });
   this.photoObserver = observer;
   observer.observe(heading);
   host.querySelectorAll('.hero-photo img, .services-photo, .service-image, .products-image img, .product-photo, .guide-photo img').forEach(image => this.observePhoto(image));
   this.observePrinciple();
   this.destroyRef.onDestroy(() => observer.disconnect());
  });
 }
 private observePhoto(image: Element, force = false) {
  if (!this.photoObserver || image.classList.contains('veluna-motion-photo') || this.visiblePhotos.has(image)) return;
  if (image instanceof HTMLImageElement && image.complete && !image.naturalWidth) {
   image.classList.remove('veluna-motion-pending');
   this.photoObserver.unobserve(image);
   return;
  }
  const rect = image.getBoundingClientRect();
  const clip = image.closest('.service-grid')?.getBoundingClientRect();
  const visible = rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth &&
   (!clip || (rect.right > clip.left && rect.left < clip.right));
  if (visible && !force) {
   this.visiblePhotos.add(image);
   return;
  }
  image.classList.add('veluna-motion-pending');
  image.addEventListener('error', () => {
   image.classList.remove('veluna-motion-pending');
   this.photoObserver?.unobserve(image);
  }, { once: true });
  this.photoObserver.observe(image);
 }
 private observePrinciple(force = false) {
  const image = this.host.nativeElement.querySelectorAll('.principle-scenes article img')[this.principleIndex()];
  if (image) this.observePhoto(image, force);
 }
 readonly services=services; readonly products=products;
 readonly principlesReady=signal(false); readonly principleIndex=signal(0);
 selectPrinciple(index:number){
  if(index===this.principleIndex())return;
  const previous=this.host.nativeElement.querySelectorAll('.principle-scenes article img')[this.principleIndex()];
  if(previous)this.photoObserver?.unobserve(previous);
  this.principleIndex.set(index);
  this.observePrinciple(true);
 }
 changePrinciple(direction:number){this.selectPrinciple((this.principleIndex()+direction+3)%3);}
 readonly groups=['Cuidado y salud','Estética y alineación','Función y protección'];
 serviceIcon(group:string){return group==='Cuidado y salud'?'/icons/care.svg':group==='Estética y alineación'?'/icons/aesthetics.svg':'/icons/function.svg';}
 scrollServices(groupIndex:number,direction:number){const list=document.getElementById('service-list-'+groupIndex);if(list){const card=list.querySelector<HTMLElement>('.service-card');if(card)list.scrollBy({left:direction*(card.offsetWidth+16)});}}
 menuOpen=false; context=''; draft=generalDraft; copyFeedback=signal(''); private guideDraft=false; private draftVersion=0;
 closeNav():void{this.menuOpen=false;}
 contact(context='',fromGuide=false){this.context=context;this.guideDraft=fromGuide;this.draft='Hola, me gustaría solicitar una valoración dental. '+(context?context+' ':'')+'¿Qué debo tener en cuenta para una primera visita?';this.copyFeedback.set('');this.draftVersion++;this.menuOpen=false;setTimeout(()=>document.getElementById('contact-title')?.focus({preventScroll:true}));}
 guideContact(ids:readonly InterestId[]){this.contact(ids.length===1&&ids[0]==='no-se'?'Me gustaría empezar con una valoración general.':'Mis intereses son: '+interests.filter(i=>ids.includes(i.id)).map(i=>i.label).join(', ')+'.',true);document.getElementById('contacto')?.scrollIntoView();}
 resetContact(){this.context='';this.guideDraft=false;this.draft=generalDraft;this.copyFeedback.set('');this.draftVersion++;}
 invalidateGuideContact(){if(this.guideDraft)this.resetContact();}
 editDraft(value:string){this.draft=value;this.copyFeedback.set('');this.draftVersion++;}
 async copyDraft(){if(!this.draft.trim())return;const version=this.draftVersion;try{if(!navigator.clipboard?.writeText)throw new Error();await navigator.clipboard.writeText(this.draft);if(version===this.draftVersion)this.copyFeedback.set('Mensaje copiado.');}catch{if(version!==this.draftVersion)return;this.copyFeedback.set('No se pudo copiar. Selecciona el texto y cópialo manualmente.');const field=document.getElementById('contact-draft') as HTMLTextAreaElement|null;field?.focus({preventScroll:true});field?.select();}}
 closeMenu(){this.menuOpen=false;setTimeout(()=>document.getElementById('menu-button')?.focus());}
}
