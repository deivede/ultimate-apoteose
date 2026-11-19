import React from 'react';
import './SchoolLogoCSS.css';

/**
 * Identifica a chave da escola a partir do nome (normalizado sem acentos).
 */
export function getSchoolSlug(nome = '') {
  const norm = String(nome)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (norm.includes('portela')) return 'portela';
  if (norm.includes('mangueira')) return 'mangueira';
  if (norm.includes('beija-flor') || norm.includes('beija flor')) return 'beija-flor';
  if (norm.includes('salgueiro')) return 'salgueiro';
  if (norm.includes('mocidade')) return 'mocidade';
  if (norm.includes('imperatriz')) return 'imperatriz';
  if (norm.includes('tijuca')) return 'tijuca';
  if (norm.includes('vila isabel')) return 'vila-isabel';
  if (norm.includes('grande rio')) return 'grande-rio';
  if (norm.includes('viradouro')) return 'viradouro';
  if (norm.includes('tuiuti')) return 'tuiuti';
  if (norm.includes('porto da pedra')) return 'porto-da-pedra';
  if (norm.includes('ilha')) return 'uniao-da-ilha';
  if (norm.includes('marica')) return 'uniao-de-marica';
  if (norm.includes('estacio')) return 'estacio';
  if (norm.includes('imperio serrano')) return 'imperio-serrano';
  if (norm.includes('sao clemente')) return 'sao-clemente';
  if (norm.includes('caprichosos')) return 'caprichosos';
  return 'default-escola';
}

/**
 * Logos minimalistas 100% em CSS puro para cada Escola de Samba (sem <svg> e sem <img>).
 */
export default function SchoolLogoCSS({ schoolName }) {
  const slug = getSchoolSlug(schoolName);

  return (
    <div className={`css-school-crest crest-${slug}`} aria-label={`Logo CSS ${schoolName}`}>
      {/* Raios do Pavilhão de Fundo */}
      <div className="crest-rays" />

      {/* Anel / Escudo Interno */}
      <div className="crest-core">
        {slug === 'portela' && (
          <div className="art-portela">
            <span className="wing-left" />
            <span className="wing-right" />
            <span className="eagle-body" />
            <span className="eagle-head" />
            <span className="eagle-star" />
          </div>
        )}

        {slug === 'mangueira' && (
          <div className="art-mangueira">
            <span className="mang-crown" />
            <span className="mang-surdo" />
            <span className="mang-stick-1" />
            <span className="mang-stick-2" />
          </div>
        )}

        {slug === 'beija-flor' && (
          <div className="art-beija-flor">
            <span className="bf-flower" />
            <span className="bf-wing-back" />
            <span className="bf-wing-front" />
            <span className="bf-body" />
            <span className="bf-tail" />
            <span className="bf-beak" />
          </div>
        )}

        {slug === 'salgueiro' && (
          <div className="art-salgueiro">
            <span className="salg-diamond" />
            <span className="salg-pandeiro" />
            <span className="salg-tamborim" />
            <span className="salg-stick" />
          </div>
        )}

        {slug === 'mocidade' && (
          <div className="art-mocidade">
            <span className="moc-orbit" />
            <span className="moc-star-outer" />
            <span className="moc-star-inner" />
          </div>
        )}

        {slug === 'imperatriz' && (
          <div className="art-imperatriz">
            <span className="imp-wreath-l" />
            <span className="imp-wreath-r" />
            <span className="imp-crown-velvet" />
            <span className="imp-crown-gold" />
            <span className="imp-gem" />
          </div>
        )}

        {slug === 'tijuca' && (
          <div className="art-tijuca">
            <span className="tij-fan" />
            <span className="tij-eyespot-1" />
            <span className="tij-eyespot-2" />
            <span className="tij-eyespot-3" />
            <span className="tij-peacock-body" />
            <span className="tij-peacock-crest" />
          </div>
        )}

        {slug === 'vila-isabel' && (
          <div className="art-vila-isabel">
            <span className="vila-crown" />
            <span className="vila-note-head" />
            <span className="vila-note-stem" />
            <span className="vila-note-flag" />
          </div>
        )}

        {slug === 'grande-rio' && (
          <div className="art-grande-rio">
            <span className="gr-crown" />
            <span className="gr-ring-green" />
            <span className="gr-ring-red" />
            <span className="gr-ring-gold" />
          </div>
        )}

        {slug === 'viradouro' && (
          <div className="art-viradouro">
            <span className="vir-shield" />
            <span className="vir-crown" />
            <span className="vir-star" />
          </div>
        )}

        {slug === 'tuiuti' && (
          <div className="art-tuiuti">
            <span className="tui-crown" />
            <span className="tui-lyre-outer" />
            <span className="tui-lyre-inner" />
            <span className="tui-lyre-strings" />
            <span className="tui-lyre-base" />
          </div>
        )}

        {slug === 'porto-da-pedra' && (
          <div className="art-porto-da-pedra">
            <span className="pdp-ear-l" />
            <span className="pdp-ear-r" />
            <span className="pdp-tiger-head" />
            <span className="pdp-stripe-l" />
            <span className="pdp-stripe-r" />
            <span className="pdp-eye-l" />
            <span className="pdp-eye-r" />
            <span className="pdp-muzzle" />
          </div>
        )}

        {slug === 'uniao-da-ilha' && (
          <div className="art-uniao-da-ilha">
            <span className="ilha-sun" />
            <span className="ilha-seahorse" />
            <span className="ilha-wave-1" />
            <span className="ilha-wave-2" />
          </div>
        )}

        {slug === 'uniao-de-marica' && (
          <div className="art-uniao-de-marica">
            <span className="mar-sun" />
            <span className="mar-star" />
            <span className="mar-wave-1" />
            <span className="mar-wave-2" />
          </div>
        )}

        {(slug === 'estacio' ||
          slug === 'imperio-serrano' ||
          slug === 'sao-clemente' ||
          slug === 'caprichosos' ||
          slug === 'default-escola') && (
          <div className="art-default-crest">
            <span className="def-star" />
          </div>
        )}
      </div>
    </div>
  );
}
