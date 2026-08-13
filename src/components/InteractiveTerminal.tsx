import React, { useState } from 'react';
import { TEAM_MEMBERS, PROJECTS, TECH_STACK } from '../data/portfolioData';

export const InteractiveTerminal: React.FC = () => {
  const [inputCommand, setInputCommand] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string | React.ReactNode }>>([
    {
      cmd: 'init',
      output: (
        <div className="text-[#00dbe9]">
          RPL Cyber Terminal v2.4.0 [SMK Software Engineering Matrix]<br />
          Type <span className="text-[#ebb2ff] font-bold">help</span> or click command chips below to begin diagnostic.
        </div>
      ),
    },
  ]);

  const handleCommand = (cmdStr: string) => {
    const cleanCmd = cmdStr.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === 'clear') {
      setHistory([]);
      setInputCommand('');
      return;
    }

    let outputResult: React.ReactNode = '';

    switch (cleanCmd) {
      case 'help':
        outputResult = (
          <div className="space-y-1 text-xs">
            <div className="text-[#ebb2ff] font-bold">Available Cyber Commands:</div>
            <div><span className="text-[#00dbe9]">members</span> - List RPL team engineers &amp; specialties</div>
            <div><span className="text-[#00dbe9]">builds</span> - Display featured portfolio software projects</div>
            <div><span className="text-[#00dbe9]">stack</span> - Inspect tech stack, frameworks &amp; DBs</div>
            <div><span className="text-[#00dbe9]">run java</span> - Execute Java Hello World compilation sample</div>
            <div><span className="text-[#00dbe9]">run php</span> - Execute PHP Laravel routing sample</div>
            <div><span className="text-[#00dbe9]">ping</span> - Check network connection latency &amp; status</div>
            <div><span className="text-[#00dbe9]">clear</span> - Clear terminal console output</div>
          </div>
        );
        break;

      case 'members':
        outputResult = (
          <div className="space-y-1 text-xs">
            <div className="text-[#00dbe9] font-bold">Team Roster:</div>
            {TEAM_MEMBERS.map((m) => (
              <div key={m.id} className="text-[#d4e4fa]">
                • <span className="text-[#ebb2ff]">{m.name}</span> ({m.role}): {m.specialty}
              </div>
            ))}
          </div>
        );
        break;

      case 'builds':
        outputResult = (
          <div className="space-y-1 text-xs">
            <div className="text-[#00dbe9] font-bold">Featured Builds Index:</div>
            {PROJECTS.map((p) => (
              <div key={p.id} className="text-[#d4e4fa]">
                • <span className="text-[#dbfcff] font-semibold">{p.title}</span> [{p.category}] - Stack: {p.techStack.join(', ')}
              </div>
            ))}
          </div>
        );
        break;

      case 'stack':
        outputResult = (
          <div className="space-y-1 text-xs">
            <div className="text-[#00dbe9] font-bold">Tech Stack Proficiency:</div>
            {TECH_STACK.map((s) => (
              <div key={s.id} className="text-[#d4e4fa]">
                • <span className="text-[#ebb2ff]">{s.name}</span>: {s.proficiency}% - {s.desc}
              </div>
            ))}
          </div>
        );
        break;

      case 'run java':
        outputResult = (
          <div className="bg-[#051424] p-2.5 rounded border border-[#00dbe9]/30 text-xs text-[#00dbe9] font-mono">
            $ javac Main.java &amp;&amp; java Main<br />
            &gt; System.out.println("Hello World");<br />
            [Output]: Hello World from Azzaria, Maydreaan &amp; Iving!
          </div>
        );
        break;

      case 'run php':
        outputResult = (
          <div className="bg-[#051424] p-2.5 rounded border border-[#ebb2ff]/30 text-xs text-[#ebb2ff] font-mono">
            $ php artisan test --filter=LibraryEngineTest<br />
            PASS Tests\Unit\LibraryEngineTest<br />
            ✓ return book calculate fine (12ms)
          </div>
        );
        break;

      case 'ping':
        outputResult = (
          <div className="text-xs text-[#00dbe9]">
            PING ais-dev-3mk3kprokz6hgqr5tmaimp.run.app: 64 bytes, time=11.4ms, TTL=64.<br />
            ALL SYSTEMS NOMINAL. Packet loss: 0%.
          </div>
        );
        break;

      default:
        outputResult = (
          <div className="text-xs text-[#ffb4ab]">
            Command not recognized: "{cmdStr}". Type <span className="text-[#00dbe9] font-bold">help</span> for command list.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { cmd: cmdStr, output: outputResult }]);
    setInputCommand('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(inputCommand);
    }
  };

  return (
    <div className="w-full bg-[#051424] border border-[#00dbe9]/40 rounded-2xl overflow-hidden shadow-xl font-['JetBrains_Mono']">
      {/* Terminal Header */}
      <div className="bg-[#122131] px-4 py-2.5 border-b border-white/10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ffb4ab]"></span>
          <span className="w-3 h-3 rounded-full bg-[#ebb2ff]"></span>
          <span className="w-3 h-3 rounded-full bg-[#00dbe9]"></span>
          <span className="text-xs text-[#b9cacb] font-medium ml-2">cyber-terminal@rpl-smk:~</span>
        </div>
        <div className="text-[10px] text-[#00dbe9] bg-[#051424] px-2 py-0.5 rounded border border-[#00dbe9]/30">
          ONLINE
        </div>
      </div>

      {/* Quick Command Chips */}
      <div className="p-2.5 bg-[#0d1c2d] border-b border-white/5 flex flex-wrap gap-1.5 text-xs">
        {['help', 'members', 'builds', 'stack', 'run java', 'run php', 'ping', 'clear'].map((chip) => (
          <button
            key={chip}
            onClick={() => handleCommand(chip)}
            className="px-2.5 py-1 rounded bg-[#1c2b3c] border border-white/10 text-[#00dbe9] hover:bg-[#00dbe9]/20 transition-all text-[11px] cursor-pointer"
          >
            $ {chip}
          </button>
        ))}
      </div>

      {/* Terminal Output Area */}
      <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs leading-relaxed">
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2 text-[#b9cacb]">
              <span className="text-[#00dbe9]">&gt;</span>
              <span className="text-[#dbfcff]">{item.cmd}</span>
            </div>
            <div className="pl-4">{item.output}</div>
          </div>
        ))}
      </div>

      {/* Command Input Field */}
      <div className="p-3 bg-[#122131] border-t border-white/10 flex items-center gap-2">
        <span className="text-[#00dbe9] font-bold text-sm">&gt;</span>
        <input
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command here (e.g. 'help', 'members', 'run java')..."
          className="w-full bg-transparent border-none outline-none text-xs text-[#dbfcff] placeholder-[#b9cacb]/40 font-['JetBrains_Mono']"
        />
        <button
          onClick={() => handleCommand(inputCommand)}
          className="px-3 py-1 bg-[#00dbe9] text-[#002022] font-bold rounded text-xs hover:bg-[#7df4ff] cursor-pointer"
        >
          Send
        </button>
      </div>
    </div>
  );
};
