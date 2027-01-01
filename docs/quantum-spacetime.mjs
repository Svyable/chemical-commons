// SPDX-License-Identifier: 0BSD
import {stateFor,atPhase,density,phaseOf} from './quantum-model.mjs';
const TAU=2*Math.PI;
// τ = Ry t / ħ with E_n/Ry = -1/n². The mix has gap ΔE/Ry = 3/4.
// For the mix, remove the common 1s phase: exp(-i 3τ/4) is the relative phase.
export function physicalTime(id,cyclePhase){
 if(!Number.isFinite(cyclePhase))throw Error('Invalid cycle phase');
 return id==='mix'?4*cyclePhase/3:stateFor(id).n**2*cyclePhase;
}
export function waveAtTime(id,parts,tau){
 if(!Number.isFinite(tau))throw Error('Invalid scaled time');
 return atPhase(parts,id==='mix'?3*tau/4:-tau/(stateFor(id).n**2));
}
export function spacetimeField(id,parts,cyclePhase){
 const tau=physicalTime(id,cyclePhase),wave=waveAtTime(id,parts,tau),p=density(wave);
 return {tau,wave,density:p,phase:p===0?null:phaseOf(wave)};
}
export const timeOffsets=Object.freeze([-Math.PI/2,0,Math.PI/2]);
export function frameTimes(id,cyclePhase){return timeOffsets.map(offset=>({offset,phase:cyclePhase+offset,tau:physicalTime(id,cyclePhase+offset)}))}
export function wrapPhase(x){if(!Number.isFinite(x))throw Error('Invalid phase');return ((x%TAU)+TAU)%TAU;}
export function latticeJitter(i,j,k,axis){
 // Immutable, deterministic sub-cell sampling; no moving particles.
 let a=Math.imul(i+1,73856093)^Math.imul(j+1,19349663)^Math.imul(k+1,83492791)^Math.imul(axis+1,2654435761);
 a=Math.imul(a^(a>>>16),0x45d9f3b);a=Math.imul(a^(a>>>16),0x45d9f3b);a^=a>>>16;
 return ((a>>>0)/4294967296-.5)*.7;
}

// Analytical probability over the fixed world half-space x>0, not a measured detector.
// ψ̃_1s=e^-ρ/√π, ψ̃_2p,+1=-(x+iy)e^-ρ/2/(8√π).
// The cross term is -(x cos θ + y sin θ)e^-3ρ/2/(8π).
// On x>0 the y term cancels, ∫x e^-3ρ/2 d³ρ = π·3!/(3/2)^4 = 32π/27.
export function halfSpaceProbability(id,cyclePhase){
 if(!Number.isFinite(cyclePhase))throw Error('Invalid phase');
 return {coherent:id==='mix'?.5-4*Math.cos(cyclePhase)/27:.5,incoherent:.5};
}
