import React, { useState, useEffect } from 'react';
import './SchoolLogoCSS.css';

const SCHOOL_CUSTOM_IMAGES = {
  salgueiro: '/images/escolas/salgueiro.png',
  mocidade: '/images/escolas/mocidade.png',
  imperatriz: '/images/escolas/imperatriz.png',
  mangueira: '/images/escolas/mangueira.png',
  viradouro: '/images/escolas/viradouro.png',
  'grande-rio': '/images/escolas/grande-rio.png',
  tijuca: '/images/escolas/tijuca.jpg',
  'vila-isabel': '/images/escolas/vila-isabel.png',
  'beija-flor': '/images/escolas/beija-flor.png'
};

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
  [['unidos de padre miguel'], 'unidos-de-padre-miguel'],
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
  'uniao-de-marica': ['mar-sun', 'mar-star', 'mar-wave-1', 'mar-wave-2'],
  'imperio-serrano': ['impser-cross', 'impser-dome', 'impser-arch-l', 'impser-arch-r', 'impser-arch-c', 'impser-band'],
  'sao-clemente': ['sc-pandeiro-rim', 'sc-urca', 'sc-pao-acucar', 'sc-cable', 'sc-bay'],
  estacio: ['est-star', 'est-mane', 'est-ear-l', 'est-ear-r', 'est-face', 'est-eye-l', 'est-eye-r', 'est-muzzle'],
  'unidos-de-padre-miguel': ['upm-horn-l', 'upm-horn-r', 'upm-ear-l', 'upm-ear-r', 'upm-head', 'upm-eye-l', 'upm-eye-r', 'upm-snout', 'upm-ring'],
  caprichosos: ['cap-shield', 'cap-snake-l', 'cap-snake-r', 'cap-head-l', 'cap-head-r', 'cap-tail']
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
 * Retorna true se a escola possui imagem oficial ou escudo em CSS personalizado
 * (isto é, não cai no fallback genérico art-default-crest).
 */
export function hasSchoolCrest(nome = '') {
  const slug = getSchoolSlug(nome);
  return Boolean(SCHOOL_CUSTOM_IMAGES[slug] || CREST_PARTS[slug]);
}

/**
 * Logos das Escolas de Samba: usa imagem oficial quando configurada (com fallback automático
 * para o escudo em CSS puro caso a imagem não carregue).
 */
export default function SchoolLogoCSS({ schoolName }) {
  const slug = getSchoolSlug(schoolName);
  const customImageSrc = SCHOOL_CUSTOM_IMAGES[slug] || null;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [slug]);

  if (customImageSrc && !imgFailed) {
    return (
      <div
        className={`css-school-crest css-school-crest-image crest-${slug}`}
        aria-label={`Escudo ${schoolName}`}
      >
        <img
          src={customImageSrc}
          alt={`Escudo de ${schoolName}`}
          className="school-crest-img"
          draggable={false}
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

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
