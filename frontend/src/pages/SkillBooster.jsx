import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { skillsNotes } from '../data/skillsNotes';

const SkillBooster = () => {
  const [activeSkillId, setActiveSkillId] = useState(skillsNotes[0].id);

  const activeSkill = skillsNotes.find(skill => skill.id === activeSkillId);

  // Group skills by category for the sidebar
  const groupedSkills = skillsNotes.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-heading mb-4 text-white">Skill Booster</h1>
          <p className="text-xl text-text-muted max-w-2xl">
            Access our comprehensive library of written notes, cheat sheets, and best practices across various technologies.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar */}
          <div className="lg:w-1/4 shrink-0">
            <div className="sticky top-32 glass-panel p-6 border border-white/5 h-[calc(100vh-10rem)] overflow-y-auto custom-scrollbar">
              <h3 className="text-lg font-heading mb-6 text-white border-b border-white/10 pb-4">Topics</h3>
              
              <div className="space-y-8">
                {Object.entries(groupedSkills).map(([category, skills]) => (
                  <div key={category}>
                    <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 pl-2">
                      {category}
                    </h4>
                    <ul className="space-y-1">
                      {skills.map(skill => (
                        <li key={skill.id}>
                          <button
                            onClick={() => setActiveSkillId(skill.id)}
                            className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                              activeSkillId === skill.id 
                                ? 'bg-accent-primary/20 text-accent-secondary border border-accent-primary/30' 
                                : 'text-text-main hover:bg-white/5 border border-transparent'
                            }`}
                          >
                            {skill.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Reading Area */}
          <div className="lg:w-3/4">
            <div className="glass-panel p-8 md:p-12 border border-white/10 shadow-[0_0_50px_rgba(0,229,255,0.03)] min-h-[calc(100vh-10rem)]">
              {activeSkill ? (
                <div className="prose prose-invert max-w-none prose-headings:font-heading prose-headings:text-white prose-p:text-text-muted prose-p:leading-relaxed prose-a:text-accent-secondary hover:prose-a:text-accent-primary prose-pre:bg-[#0d1117] prose-pre:border prose-pre:border-white/10 prose-code:text-accent-secondary prose-li:text-text-muted marker:text-accent-primary">
                  <ReactMarkdown>{activeSkill.content}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-text-muted">
                  Select a topic from the sidebar to view notes.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SkillBooster;
