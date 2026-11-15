import {describe,it,expect} from 'vitest';
import {resolveGuideOptions} from './guide-options';
describe('opciones del orientador',()=>{
 it('permite empezar sin tratamiento y distingue una selección vacía',()=>{
 expect(resolveGuideOptions([]).mode).toBe('empty');
 expect(resolveGuideOptions(['no-se']).reason).toBe('unsure');
 });
 it('conserva alternativas múltiples en orden estable sin duplicar grupos',()=>{
 const result=resolveGuideOptions(['alineacion','color','color']);
 expect(result.groups.map(g=>g.id)).toEqual(['color','alineacion']);
 expect(result.groups[0].services).toEqual(['prevencion','blanqueamiento']);
 expect(result).toEqual(resolveGuideOptions(['color','alineacion']));
 });
 it('prioriza valoración ante molestias sin alterar la selección original',()=>{
 const selected: ('molestias'|'color')[]=['molestias','color'];
 expect(resolveGuideOptions(selected)).toEqual({mode:'assessment',reason:'discomfort',groups:[]});
 expect(selected).toEqual(['molestias','color']);
 });
 it('ignora no-se mezclado con un interés concreto y no pierde grupos',()=>{
 expect(resolveGuideOptions(['no-se','color'])).toEqual(resolveGuideOptions(['color']));
 expect(resolveGuideOptions(['forma','alineacion','ausencias']).groups.map(g=>g.id)).toEqual(['alineacion','forma','ausencias']);
 });
});

