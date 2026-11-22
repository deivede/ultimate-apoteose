import React from 'react';
import './SchoolLogoCSS.css';

const SCHOOL_SLUG_RULES = [
  [['portela'], 'portela'],
  [['mangueira'], 'mangueira'],
  [['beija-flor', 'beija flor'], 'beija-flor'],
  [['salgueiro'], 'salgueiro'],
  [['mocidade'], 'mocidade'],
  [['imperatriz'], 'imperatriz'],
  [['tijuca'], 'tijuca'],
  [['vila isabel'], 'vila-isabel'],
  [['grande rio'], 'grande-rio'],
  [['viradouro'], 'viradouro'],
  [['tuiuti'], 'tuiuti'],
  [['porto da pedra'], 'porto-da-pedra'],
  [['ilha'], 'uniao-da-ilha'],
  [['marica'], 'uniao-de-marica'],
  [['estacio'], 'estacio'],
  [['imperio serrano'], 'imperio-serrano'],
  [['sao clemente'], 'sao-clemente'],
  [['caprichosos'], 'caprichosos']
];

const CREST_PARTS = {
  portela: ['wing-left', 'wing-right', 'eagle-body', 'eagle-head', 'eagle-star'],
  mangueira: ['mang-crown', 'mang-surdo', 'mang-stick-1', 'mang-stick-2'],
  'beija-flor': ['bf-flower', 'bf-wing-back', 'bf-wing-front', 'bf-body', 'bf-tail', 'bf-beak'],
  salgueiro: ['salg-diamond', 'salg-pandeiro', 'salg-tamborim', 'salg-stick'],
  mocidade: ['moc-orbit', 'moc-star-outer', 'moc-star-inner'],
  imperatriz: ['imp-wreath-l', 'imp-wreath-r', 'imp-crown-velvet', 'imp-crown-gold', 'imp-gem'],
  tijuca: ['tij-fan', 'tij-eyespot-1', 'tij-eyespot-2', 'tij-eyespot-3', 'tij-peacock-body', 'tij-peacock-crest'],
  'vila-isabel': ['vila-crown', 'vila-note-head', 'vila-note-stem', 'vila-note-flag'],
  'grande-rio': ['gr-crown', 'gr-ring-green', 'gr-ring-red', 'gr-ring-gold'],
  viradouro: ['vir-shield', 'vir-crown', 'vir-star'],
  tuiuti: ['tui-crown', 'tui-lyre-outer', 'tui-lyre-inner', 'tui-lyre-strings', 'tui-lyre-base'],
  'porto-da-pedra': ['pdp-ear-l', 'pdp-ear-r', 'pdp-tiger-head', 'pdp-stripe-l', 'pdp-stripe-r', 'pdp-eye-l', 'pdp-eye-r', 'pdp-muzzle'],
  'uniao-da-ilha': ['ilha-sun', 'ilha-seahorse', 'ilha-wave-1', 'ilha-wave-2'],
  'uniao-de-marica': ['mar-sun', 'mar-star', 'mar-wave-1', 'mar-wave-2']
};

/**
 * Identifica a chave da escola a partir do nome (normalizado sem acentos).
 */
export function getSchoolSlug(nome = '') {
  const norm = String(nome)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const match = SCHOOL_SLUG_RULES.find(([keywords]) =>
    keywords.some((kw) => norm.includes(kw))
  );
  return match ? match[1] : 'default-escola';
}

/**
 * Logos minimalistas 100% em CSS puro para cada Escola de Samba (sem <svg> e sem <img>).
 */
export default function SchoolLogoCSS({ schoolName }) {
  const slug = getSchoolSlug(schoolName);
  const parts = CREST_PARTS[slug];
  const artClass = parts ? `art-${slug}` : 'art-default-crest';
  const spanClasses = parts || ['def-star'];

  return (
    <div className={`css-school-crest crest-${slug}`} aria-label={`Logo CSS ${schoolName}`}>
      <div className="crest-rays" />
      <div className="crest-core">
        <div className={artClass}>
          {spanClasses.map((cls) => (
            <span key={cls} className={cls} />
          ))}
        </div>
      </div>
    </div>
  );
}
