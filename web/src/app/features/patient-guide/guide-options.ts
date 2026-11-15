export const interests = [
{id:'cuidado',label:'Cuidar mi salud dental y mi rutina',title:'Cuidado preventivo y de las encías',text:'Puedes conversar sobre limpieza y prevención o sobre atención específica de las encías. La valoración ayuda a distinguir qué tipo de cuidado corresponde.',services:['prevencion','encias']},
{id:'color',label:'Explorar un cambio en el color de mis dientes',title:'Entender qué está cambiando el color',text:'Una limpieza profesional y un blanqueamiento tienen propósitos diferentes. La valoración permite explorar si alguna de estas opciones se relaciona con lo que buscas.',services:['prevencion','blanqueamiento']},
{id:'alineacion',label:'Conocer opciones para alinear mi sonrisa',title:'Comparar opciones de ortodoncia',text:'Brackets y alineadores son alternativas que puedes conversar. La elección necesita una evaluación de tu sonrisa y tu mordida.',services:['ortodoncia']},
{id:'forma',label:'Conversar sobre la forma o apariencia de mis dientes',title:'Explorar distintas maneras de cambiar la apariencia',text:'Restauraciones, carillas u ortodoncia pueden responder a objetivos diferentes. La valoración ayuda a distinguir cuáles vale la pena explorar y qué implicaría cada opción.',services:['restauraciones','carillas','ortodoncia']},
{id:'ausencias',label:'Conocer opciones para reemplazar dientes ausentes',title:'Conversar sobre rehabilitación dental',text:'Puentes, prótesis removibles e implantes son alternativas con requisitos y cuidados distintos. Una evaluación permite conocer cuáles podrían considerarse en tu caso.',services:['rehabilitacion']},
{id:'molestias',label:'Consultar una molestia o un cambio que he notado',title:'',text:'',services:[]},
{id:'no-se',label:'Aún no sé qué consultar',title:'',text:'',services:[]}
] as const;
export type InterestId = typeof interests[number]['id'];
export function resolveGuideOptions(selected: readonly InterestId[]) {
 if(!selected.length) return {mode:'empty' as const,reason:'none',groups:[]};
 if(selected.includes('molestias')) return {mode:'assessment' as const,reason:'discomfort',groups:[]};
 const groups = interests.filter(i => i.id !== 'no-se' && selected.includes(i.id));
 if(!groups.length) return {mode:'assessment' as const,reason:'unsure',groups:[]};
 return {mode:'options' as const,reason:'interests',groups};
}

