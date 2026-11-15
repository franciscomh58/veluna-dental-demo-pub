import {ChangeDetectionStrategy,Component,output} from '@angular/core';
import {interests,InterestId,resolveGuideOptions} from './guide-options';
import {services} from '../landing/data/site-content';
@Component({
 selector:'app-patient-guide',
 changeDetection:ChangeDetectionStrategy.Eager,
 templateUrl:'./patient-guide.component.html',
 styleUrls:['../../../../public/styles/veluna-motion.css','./patient-guide.component.css']
})
export class PatientGuide {
 readonly interests=interests;
 readonly consultationRequested=output<readonly InterestId[]>();
 readonly guideReset=output<void>();
 readonly interestsChanged=output<void>();
 selected:InterestId[]=[];
 step=1; error=false;
 get result(){return resolveGuideOptions(this.selected);}
 get selectedLabels(){return interests.filter(i=>this.selected.includes(i.id)).map(i=>i.label).join(' · ');}
 toggle(id:InterestId){
 this.selected=this.selected.includes(id)?this.selected.filter(i=>i!==id):id==='no-se'?['no-se']:[...this.selected.filter(i=>i!=='no-se'),id];
 this.error=false;
 this.interestsChanged.emit();
 }
 next(){if(!this.selected.length){this.error=true;return;}this.step=2;this.focusTitle();}
 back(){this.step=1;this.focusTitle();}
 reset(){this.selected=[];this.step=1;this.error=false;this.guideReset.emit();this.focusTitle();}
 focusTitle(){setTimeout(()=>document.getElementById('guide-title')?.focus());}
 serviceName(id:string){return services.find(s=>s.id===id)?.name??id;}
}

