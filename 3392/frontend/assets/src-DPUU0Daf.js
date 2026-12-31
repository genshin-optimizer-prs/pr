import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{R as t,d as n,tt as r,v as i}from"./src-BHZhMVjv.js";import{At as a,Bi as o,D as s,Fn as c,Ft as l,Jn as u,K as d,Oi as f,On as p,an as m,ct as h,ft as g,hr as _,n as v,on as y,ot as b,pn as x,rn as S,sn as C,tn as w,x as T,zn as E}from"./src-CS9iT5Ve.js";import{t as D}from"./util-CIuJoRXW.js";import{B as O,H as k,R as A,U as j,V as M}from"./index-D-Piqx_q.js";var N=e(f(),1),P=_((0,N.jsx)(`path`,{d:`M16.01 11H4v2h12.01v3L20 12l-3.99-4z`}),`ArrowRightAlt`),F=e(o()),I=e(j());function L(){I.default.send({hitType:`pageview`,page:`/doc`});let{params:{currentTab:e}}=g(`/doc/:currentTab`)??{params:{currentTab:``}};return C(S,{children:[C(p,{container:!0,sx:{px:2,py:1},children:[y(p,{sx:{flexGrow:1},children:y(u,{variant:`h6`,children:`Documentation`})}),y(p,{children:y(u,{variant:`h6`,children:y(a,{color:`info`,children:`Version 3`})})})]}),y(r,{}),y(c,{children:C(p,{container:!0,spacing:1,children:[y(p,{size:{xs:12,md:2},children:y(S,{bgt:`light`,sx:{height:`100%`},children:C(O,{orientation:`vertical`,value:e,"aria-label":`Documentation Navigation`,sx:{borderRight:1,borderColor:`divider`},children:[y(M,{label:`Overview`,value:``,component:A,nativeButton:!1,to:``}),y(M,{label:`Key naming convention`,value:`KeyNaming`,component:A,nativeButton:!1,to:`KeyNaming`}),y(M,{label:y(`code`,{children:`StatKey`}),value:`StatKey`,component:A,nativeButton:!1,to:`StatKey`}),y(M,{label:y(`code`,{children:`ArtifactSetKey`}),value:`ArtifactSetKey`,component:A,nativeButton:!1,to:`ArtifactSetKey`}),y(M,{label:y(`code`,{children:`CharacterKey`}),value:`CharacterKey`,component:A,nativeButton:!1,to:`CharacterKey`}),y(M,{label:y(`code`,{children:`WeaponKey`}),value:`WeaponKey`,component:A,nativeButton:!1,to:`WeaponKey`}),y(M,{label:y(`code`,{children:`MaterialKey`}),value:`MaterialKey`,component:A,nativeButton:!1,to:`MaterialKey`}),y(M,{label:`Version History`,value:`VersionHistory`,component:A,nativeButton:!1,to:`VersionHistory`})]})})}),y(p,{size:{xs:12,md:10},children:y(S,{bgt:`light`,sx:{height:`100%`},children:y(c,{children:y(F.Suspense,{fallback:y(x,{variant:`rectangular`,width:`100%`,height:600}),children:C(h,{children:[y(b,{index:!0,element:y(H,{})}),y(b,{path:`/VersionHistory`,element:y(Y,{})}),y(b,{path:`/MaterialKey`,element:y(J,{})}),y(b,{path:`/ArtifactSetKey`,element:y(G,{})}),y(b,{path:`/WeaponKey`,element:y(q,{})}),y(b,{path:`/CharacterKey`,element:y(K,{})}),y(b,{path:`/StatKey`,element:y(W,{})}),y(b,{path:`/KeyNaming`,element:y(U,{})})]})})})})})]})})]})}var R=`interface IGOOD {
  format: "GOOD" // A way for people to recognize this format.
  version: number // GOOD API version.
  source: string // The app that generates this data.
  characters?: ICharacter[]
  artifacts?: IArtifact[]
  weapons?: IWeapon[]
  materials?: { // Added in version 2
    [key:MaterialKey]: number
  }
}`,z=`interface IArtifact {
  setKey: SetKey //e.g. "GladiatorsFinale"
  slotKey: SlotKey //e.g. "plume"
  level: number //0-20 inclusive
  rarity: number //1-5 inclusive
  mainStatKey: StatKey
  location: CharacterKey|"" //where "" means not equipped.
  lock: boolean //Whether the artifact is locked in game.
  substats: ISubstat[]
  // Below are new to GOOD 3
  totalRolls?: number // 3-9 for valid 5* artifacts; includes starting rolls
  astralMark?: boolean // Favorite star in-game
  elixirCrafted?: boolean // Flag for if the artifact was created using Sanctifying Elixir. This guarantees the main stat + 2 additional rolls on the first 2 substats
  unactivatedSubstats?: ISubstat[] // Unactivated substat(s). Once a substat is activated, it should be moved to \`substats\` instead
}

interface ISubstat {
  key: StatKey //e.g. "critDMG_"
  value: number //e.g. 19.4
  // Below is new to GOOD 3
  initialValue?: number // Initial roll of the artifact, if it is known. This includes the first roll of this stat, even if it was not revealed initially e.g. from \`unactivatedSubstats\`
}

type SlotKey = "flower" | "plume" | "sands" | "goblet" | "circlet"`,B=`interface IWeapon {
  key: WeaponKey //"CrescentPike"
  level: number //1-90 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  refinement: number //1-5 inclusive
  location: CharacterKey | "" //where "" means not equipped.
  lock: boolean //Whether the weapon is locked in game.
}`,V=`interface ICharacter {
  key: CharacterKey //e.g. "Rosaria"
  level: number //1-100 inclusive
  constellation: number //0-6 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  talent: { //does not include boost from constellations. 1-15 inclusive
    auto: number
    skill: number
    burst: number
  }
}`;function H(){return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`Genshin Open Object Description (GOOD)`}),C(u,{gutterBottom:!0,children:[y(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),y(u,{gutterBottom:!0,children:`As of version 6.0.0, Genshin Optimizer's database export conforms to this format.`}),y(w,{text:R}),y(`br`,{}),y(u,{gutterBottom:!0,variant:`h4`,children:`Artifact data representation`}),y(w,{text:z}),y(`br`,{}),y(u,{gutterBottom:!0,variant:`h4`,children:`Weapon data representation`}),y(w,{text:B}),y(`br`,{}),y(u,{gutterBottom:!0,variant:`h4`,children:`Character data representation`}),y(w,{text:V})]})}function U(){return C(S,{children:[y(c,{children:y(u,{children:`Key Naming Convention`})}),y(r,{}),C(c,{children:[C(u,{gutterBottom:!0,children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,y(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),C(u,{gutterBottom:!0,children:[` `,`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`]}),C(u,{children:[y(`code`,{children:`Gladiator's Finale`}),` `,y(P,{sx:{verticalAlign:`bottom`}}),` `,y(`code`,{children:`GladiatorsFinale`})]}),C(u,{children:[y(`code`,{children:`Spirit Locket of Boreas`}),` `,y(P,{sx:{verticalAlign:`bottom`}}),` `,y(`code`,{children:`SpiritLocketOfBoreas`})]}),C(u,{children:[y(`code`,{children:`"The Catch"`}),` `,y(P,{sx:{verticalAlign:`bottom`}}),` `,y(`code`,{children:`TheCatch`})]})]})]})}function W(){let{t:e}=l(`statKey_gen`),t=`type StatKey\n  = ${[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>`"${t}" //${e(t)}${D(t)}`).join(`
  | `)}`;return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`StatKey`}),y(w,{text:t})]})}function G(){let{t:e}=l(`artifactNames_gen`),t=`type ArtifactSetKey\n  = ${[...new Set(d)].sort().map(t=>`"${t}" //${e(`artifactNames_gen:${t}`)}`).join(`
  | `)}`;return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`ArtifactSetKey`}),y(w,{text:t})]})}function K(){let{t:e}=l(`charNames_gen`),t=i(),{gender:r}=n(),a=`type CharacterKey\n  = ${[...new Set(T)].sort().map(n=>`"${n}" //${e(`charNames_gen:${s(t.chars.LocationToCharacterKey(n),r)}`)}`).join(`
  | `)}`;return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`CharacterKey`}),y(w,{text:a})]})}function q(){let{t:e}=l(`weaponNames_gen`),t=`type WeaponKey\n  = ${[...new Set(v)].sort().map(t=>`"${t}" //${e(`weaponNames_gen:${t}`)}`).join(`
  | `)}`;return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`WeaponKey`}),y(w,{text:t})]})}function J(){let{t:e}=l(`material_gen`),n=`type MaterialKey\n  = ${Object.keys(t.material).sort().map(t=>`"${t}" // ${e(`${t}.name`)}`).join(`
  | `)}`;return C(m,{children:[y(u,{gutterBottom:!0,variant:`h4`,children:`MaterialKey`}),C(u,{gutterBottom:!0,children:[`The item names are taken from the english translation, and then converted into`,` `,y(k,{component:A,to:`KeyNaming`,children:y(`code`,{children:`PascalCase`})}),`.`]}),y(w,{text:n})]})}function Y(){return C(E,{sx:{display:`flex`,flexDirection:`column`,gap:2},children:[y(u,{gutterBottom:!0,variant:`h4`,children:`Version History`}),C(S,{children:[y(c,{children:y(u,{children:`Version 1`})}),y(r,{}),y(c,{children:C(u,{children:[`Created general `,y(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]}),C(S,{children:[y(c,{children:y(u,{children:`Version 2`})}),y(r,{}),y(c,{children:C(u,{children:[`Adds `,y(`code`,{children:`materials`}),` field to `,y(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})})]}),C(S,{children:[y(c,{children:y(u,{children:`Version 3`})}),y(r,{}),y(c,{children:C(u,{children:[`Adds new fields to `,y(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`,y(`br`,{}),`New fields for `,y(`code`,{children:`IArtifact`}),`:`,` `,y(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`}),y(`br`,{}),`New field for `,y(`code`,{children:`ISubstat`}),`: `,y(`code`,{children:`initialValue`})]})})]})]})}export{L as default};