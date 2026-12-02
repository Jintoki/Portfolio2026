'use client';

import { useState } from 'react';
import Tabs from '@/components/Tabs';
import AnimatedSection from '@/components/AnimatedSection';
import AutoPlayVideo from '@/components/AutoPlayVideo';
import ImageModal from '@/components/ImageModal';
import { getAssetPath } from '@/utils/assetPath';

const BODY = 'text-base sm:text-lg font-light text-gray-300 leading-relaxed'

// Renders case-study copy: paragraphs, short sub-headings, and "•" lines as a
// tidy bulleted list, so the source text stays plain strings.
function Rich({ text }) {
  const blocks = String(text || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  if (!blocks.length) return null;
  return (
    <div className="space-y-5 mb-8">
      {blocks.map((block, i) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        const bullets = lines.filter((l) => l.startsWith('•')).map((l) => l.slice(1).trim());
        const rest = lines.filter((l) => !l.startsWith('•'));
        let head = null;
        let body = rest;
        if (rest.length > 1 && rest[0].length < 70 && !/[.:]$/.test(rest[0])) {
          head = rest[0];
          body = rest.slice(1);
        }
        return (
          <div key={i} className="space-y-3">
            {head && <h3 className="text-lg font-medium text-white">{head}</h3>}
            {body.length > 0 && <p className={`${BODY} whitespace-pre-line`}>{body.join('\n')}</p>}
            {bullets.length > 0 && (
              <ul className="max-w-3xl">
                {bullets.map((b, j) => (
                  <li
                    key={j}
                    className="relative pl-6 py-2.5 border-b border-white/[0.06] text-base font-light leading-relaxed text-gray-300 before:absolute before:left-0 before:top-[1.1rem] before:h-2 before:w-2 before:rounded-full before:bg-accent"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function TabbedContent({ tabs }) {
  const [modalImage, setModalImage] = useState(null);

  return (
    <>
      <ImageModal
        src={modalImage?.src || ''}
        alt={modalImage?.alt || ''}
        highResSrc={modalImage?.highResSrc}
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
      />
      <Tabs
        tabs={[
          { id: 'interaction', label: 'Interaction' },
          { id: 'interface', label: 'User Interface' },
          { id: 'design-organization', label: 'Design Organization' },
        ]}
        defaultTab="interaction"
      >
        {(activeTab) => {
          const tabContent = tabs[activeTab];
          if (!tabContent) return null;

          return (
            <div>
              {/* Video for Interaction tab */}
              {activeTab === 'interaction' && (
                <AnimatedSection className="mb-12 flex justify-center">
                  <div className="w-full md:w-[60%]">
                    <AutoPlayVideo
                      src={getAssetPath('/Widget_Management1.mp4')}
                      width="100%"
                      className="rounded-2xl overflow-hidden border border-white/10"
                    />
                  </div>
                </AnimatedSection>
              )}

              {/* Image for Interface tab */}
              {activeTab === 'interface' && (
                <AnimatedSection className="mb-12 flex justify-center">
                  <div className="w-full">
                    <img
                      src={getAssetPath('/time-and-sales-widget.png')}
                      alt="Time and sales widget in Questrade Pro"
                      className="w-full h-auto rounded-2xl border border-white/10"
                    />
                    <p className="text-sm text-gray-400 mt-3 text-left">
                      Time and sales widget in Questrade Pro
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Design Organization comparison images */}
              {activeTab === 'design-organization' && (
                <AnimatedSection className="mb-12">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/2">
                      <img
                        src={getAssetPath('/design-org-current.png')}
                        alt="Original design organization"
                        className="w-full h-auto rounded-2xl border border-white/10"
                      />
                      <p className="text-sm text-gray-400 mt-3 text-left">
                        Original design organization
                      </p>
                    </div>
                    <div className="w-full md:w-1/2">
                      <img
                        src={getAssetPath('/design-org-proposed.png')}
                        alt="Proposed design organization"
                        className="w-full h-auto rounded-2xl border border-white/10"
                      />
                      <p className="text-sm text-gray-400 mt-3 text-left">
                        Proposed design organization
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Challenge Section */}
              <AnimatedSection className="mb-12">
                <h2 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight mb-5 text-white">
                  <span className="text-accent text-sm font-normal mr-3 align-middle">01</span>{tabContent.challenge.title}
                </h2>
                {(() => {
                  const paragraphs = tabContent.challenge.content.split('\n\n');
                  const firstParagraph = paragraphs[0] || '';
                  const secondParagraph = paragraphs.slice(1).join('\n\n') || '';

                  return (
                    <>
                      {firstParagraph && (
                        <Rich text={firstParagraph} />
                      )}

                      {/* Video for Interaction tab challenge section */}
                      {activeTab === 'interaction' && (
                        <div className="mb-8 flex justify-center">
                          <div className="w-full md:w-[50%]">
                            <AutoPlayVideo
                              src={getAssetPath('/Gridster2.mp4')}
                              width="100%"
                              className="rounded-2xl overflow-hidden border border-white/10"
                            />
                            <p className="text-sm text-gray-400 mt-3 text-left">
                              Gridster2 API posed a lot of performance issues across devices
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Image for Interface tab challenge section */}
                      {activeTab === 'interface' && (
                        <div className="mb-8 flex justify-center">
                          <div className="w-full">
                            <img
                              src={getAssetPath('/backend-gui-dashboard.png')}
                              alt="Screenshots of the GUI backend developed with backend developers"
                              className="w-full h-auto rounded-2xl border border-white/10"
                            />
                            <p className="text-sm text-gray-400 mt-3 text-left">
                              Screenshots of the GUI backend developed with backend developers
                            </p>
                          </div>
                        </div>
                      )}

                      {secondParagraph && (
                        <Rich text={secondParagraph} />
                      )}
                    </>
                  );
                })()}
              </AnimatedSection>

              {/* Image Section - Special handling for interaction tab widget images */}
              {activeTab === 'interaction' && (
                <AnimatedSection delay={0.1} className="mb-12">
                  <div className="flex flex-col md:flex-row gap-4 mb-3">
                    <div
                      className="w-full md:w-[50%] h-72 md:h-96 cursor-pointer overflow-hidden rounded-2xl border border-white/10"
                      style={{ backgroundColor: '#797979' }}
                      onClick={() =>
                        setModalImage({
                          src: getAssetPath('/widget-behaviour-template.png'),
                          alt: 'Widget Behaviour Template',
                          highResSrc: getAssetPath('/widget-behaviour-template-hr.png'),
                        })
                      }
                    >
                      <img
                        src={getAssetPath('/widget-behaviour-template.png')}
                        alt="Widget Behaviour Template"
                        className="w-full h-full object-cover object-left transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <div
                      className="w-full md:w-[50%] h-72 md:h-96 cursor-pointer overflow-hidden rounded-2xl border border-white/10"
                      style={{ backgroundColor: '#797979' }}
                      onClick={() =>
                        setModalImage({
                          src: getAssetPath('/adjusting-a-widget.png'),
                          alt: 'Adjusting a Widget',
                          highResSrc: getAssetPath('/adjusting-a-widget-hr.png'),
                        })
                      }
                    >
                      <img
                        src={getAssetPath('/adjusting-a-widget.png')}
                        alt="Adjusting a Widget"
                        className="w-full h-full object-cover object-left transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 text-left">
                    Original behaviours designed within Gridster2 API constraints
                  </p>
                </AnimatedSection>
              )}

              {/* Research/Approach/Discovery Section */}
              <AnimatedSection delay={0.2} className="mb-12">
                <h2 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight mb-5 text-white">
                  <span className="text-accent text-sm font-normal mr-3 align-middle">02</span>{tabContent.research.title}
                </h2>
                {activeTab === 'interface' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <Rich text={tabContent.research.content} />
                    </div>
                    <div>
                      <img
                        src={getAssetPath('/research-competitive-analysis.png')}
                        alt="Research competitive analysis"
                        className="w-full h-auto rounded-2xl border border-white/10"
                      />
                    </div>
                  </div>
                ) : (
                  <Rich text={tabContent.research.content} />
                )}
              </AnimatedSection>

              {/* Solution Section */}
              <AnimatedSection delay={0.3} className="mb-12">
                <h2 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight mb-5 text-white">
                  <span className="text-accent text-sm font-normal mr-3 align-middle">03</span>{tabContent.solution.title}
                </h2>
                {(() => {
                  if (
                    activeTab === 'interaction' &&
                    tabContent.solution.content.includes('Phase 2: Multi-Layer Workspace System')
                  ) {
                    const parts = tabContent.solution.content.split(
                      'Phase 2: Multi-Layer Workspace System',
                    );
                    const beforePhase2 = parts[0];
                    const phase2AndAfter =
                      'Phase 2: Multi-Layer Workspace System' + (parts[1] || '');

                    return (
                      <>
                        <Rich text={beforePhase2} />
                        <div className="mb-8">
                          <div
                            className="cursor-pointer"
                            onClick={() =>
                              setModalImage({
                                src: getAssetPath('/current-widget-management.svg'),
                                alt: 'Current widget management',
                                highResSrc: getAssetPath('/current-widget-management.svg'),
                              })
                            }
                          >
                            <img
                              src={getAssetPath('/current-widget-management.svg')}
                              alt="Current widget management"
                              className="w-full h-auto rounded-2xl transition-transform duration-300 hover:scale-[1.02]"
                            />
                          </div>
                          <p className="text-sm text-gray-400 mt-3 text-left">
                            Current implementation of widget and system behaviours
                          </p>
                        </div>
                        <Rich text={phase2AndAfter} />
                      </>
                    );
                  }

                  if (activeTab === 'design-organization') {
                    const parts = tabContent.solution.content.split('Key changes included:');
                    const intro = parts[0] || '';
                    const rest =
                      (parts[1] ? 'Key changes included:' + parts[1] : '').trim();

                    return (
                      <>
                        <Rich text={intro.trim()} />
                        <div className="mb-8">
                          <img
                            src={getAssetPath('/design-org-guide.png')}
                            alt="Guide and tutorials for design and adjacent teams"
                            className="w-full h-auto rounded-2xl border border-white/10"
                          />
                          <p className="text-sm text-gray-400 mt-3 text-left">
                            Guide and tutorials were written by me and provided to design and adjacent teams
                          </p>
                        </div>
                        {rest && (
                          <Rich text={rest} />
                        )}
                      </>
                    );
                  }

                  if (activeTab === 'interface') {
                    const updatedContent = tabContent.solution.content.replace(
                      'The feature has been shipped publicly in closed beta, with an open beta planned for Q1.',
                      'The feature has being developed in closed beta, the open beta launch will be in Q1.',
                    );

                    const paragraphs = updatedContent.split('\n\n');
                    const firstParagraph = paragraphs[0] || '';
                    const remainingContent = paragraphs.slice(1).join('\n\n');

                    return (
                      <>
                        <Rich text={firstParagraph} />
                        <div className="mb-8">
                          <div
                            className="cursor-pointer"
                            onClick={() =>
                              setModalImage({
                                src: getAssetPath('/ui-library-contributions.png'),
                                alt: 'Design system documentation for custom table',
                                highResSrc: getAssetPath('/ui-library-contributions.png'),
                              })
                            }
                          >
                            <img
                              src={getAssetPath('/ui-library-contributions.png')}
                              alt="Design system documentation for custom table"
                              className="w-full h-auto rounded-2xl transition-transform duration-300 hover:scale-[1.02]"
                            />
                          </div>
                          <p className="text-sm text-gray-400 mt-3 text-left">
                            Design system documentation for custom table
                          </p>
                        </div>
                        {remainingContent && (
                          <Rich text={remainingContent} />
                        )}
                      </>
                    );
                  }

                  return (
                    <Rich text={tabContent.solution.content} />
                  );
                })()}
              </AnimatedSection>

              {/* Additional Images - Special handling for interaction tab videos */}
              {activeTab === 'interaction' &&
                tabContent.images &&
                tabContent.images.length > 1 &&
                tabContent.images[1].alt === 'Multi-layer workspace visualization' && (
                  <AnimatedSection delay={0.4} className="mb-12">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="w-full md:w-[50%]">
                        <AutoPlayVideo
                          src={getAssetPath('/widget-layers.mp4')}
                          width="100%"
                          className="rounded-2xl overflow-hidden border border-white/10"
                        />
                        <p className="text-sm text-gray-400 mt-3 text-left">
                          Multi-layer widget architecture
                        </p>
                      </div>
                      <div className="w-full md:w-[50%]">
                        <AutoPlayVideo
                          src={getAssetPath('/infinite-canvas.mp4')}
                          width="100%"
                          className="rounded-2xl overflow-hidden border border-white/10"
                        />
                        <p className="text-sm text-gray-400 mt-3 text-left">
                          Infinite canvas
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                )}

              {/* Trade flow widget for Interface tab - above Results */}
              {activeTab === 'interface' && (
                <AnimatedSection delay={0.4} className="mb-12">
                  <div className="w-full">
                    <img
                      src={getAssetPath('/trade-flow-widget.png')}
                      alt="Trade flow widget designed to analyze aggregate time and sales data"
                      className="w-full h-auto rounded-2xl border border-white/10"
                    />
                    <p className="text-sm text-gray-400 mt-3 text-left">
                      Trade flow widget designed to analyze aggregate time and sales data
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Results Section */}
              <AnimatedSection delay={0.5} className="mb-12">
                <h2 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight mb-5 text-white">
                  <span className="text-accent text-sm font-normal mr-3 align-middle">04</span>{tabContent.results.title}
                </h2>

                {tabContent.results.summary && (
                  <Rich text={tabContent.results.summary} />
                )}

                {tabContent.results.metrics && tabContent.results.metrics.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {tabContent.results.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="bg-accent/[0.07] rounded-2xl p-6 border border-accent/25 hover:border-accent/45 transition-colors duration-200"
                      >
                        <div className="text-4xl md:text-5xl font-bold mb-3 text-white text-left">
                          {metric.value}
                        </div>
                        <div className="text-sm md:text-base text-gray-400 text-left">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {(() => {
                  const content = tabContent.results.content;
                  const lines = content.split('\n');
                  const bulletPoints = [];
                  const otherText = [];

                  lines.forEach((line) => {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('•')) {
                      bulletPoints.push(trimmed.substring(1).trim());
                    } else if (trimmed.length > 0) {
                      otherText.push(trimmed);
                    }
                  });

                  return (
                    <>
                      {bulletPoints.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                          {bulletPoints.map((point, index) => (
                            <div
                              key={index}
                              className="bg-accent/[0.07] rounded-2xl p-6 border border-accent/25 hover:border-accent/45 transition-colors duration-200"
                            >
                              <p className="text-base text-gray-200 text-left leading-relaxed">
                                {point}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {otherText.length > 0 && (
                        <div className="text-base sm:text-lg font-light text-gray-300 leading-relaxed">
                          {otherText.map((text, index) => (
                            <p key={index} className="mb-4">
                              {text}
                            </p>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </AnimatedSection>
            </div>
          );
        }}
      </Tabs>
    </>
  );
}

