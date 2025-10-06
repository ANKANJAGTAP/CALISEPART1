import React, { useState, useRef, useEffect } from 'react';
import { instrumentedBinarySearch } from './instrumentedBinarySearch';
import Celebration from './Celebration';
import './controls.css';

export default function Visualizer() {
  const [arrInput, setArrInput] = useState('1,3,5,7,9,11,13,15,17,19,21');
  const [arr, setArr] = useState([1,3,5,7,9,11,13,15,17,19,21]);
  const [targetInput, setTargetInput] = useState('11');
  const [events, setEvents] = useState([]);
  const [eventIndex, setEventIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [showCelebration, setShowCelebration] = useState(false);
  const timerRef = useRef(null);

  const ev = events[eventIndex] || { type:'init', low:0, high:arr.length-1, mid:null, comparedValue:null, comparisonsSoFar:0 };

  function parseInput() {
    return arrInput.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n)).sort((a,b) => a-b);
  }

  function generateRandom(size, max) {
    const nums = Array.from({length: size}, () => Math.floor(Math.random() * max));
    nums.sort((a,b) => a-b);
    setArr(nums);
    setArrInput(nums.join(','));
  }

  function presetBest() {
    const best = [1,3,5,7,9,11,13,15,17,19,21];
    setArr(best);
    setArrInput(best.join(','));
    setTargetInput('11');
  }

  function presetWorst() {
    const worst = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
    setArr(worst);
    setArrInput(worst.join(','));
    setTargetInput('1');
  }

  function run() {
    const target = parseInt(targetInput, 10);
    if (isNaN(target)) return;
    const { events: ev } = instrumentedBinarySearch(arr, target);
    setEvents(ev);
    setEventIndex(0);
    setIsPlaying(false);
  }

  function reset() {
    setEvents([]);
    setEventIndex(0);
    setIsPlaying(false);
    setShowCelebration(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }

  function play() {
    setIsPlaying(true);
  }

  function pause() {
    setIsPlaying(false);
  }

  function stepBack() {
    setEventIndex(prev => Math.max(0, prev - 1));
  }

  function stepForward() {
    setEventIndex(prev => Math.min(events.length - 1, prev + 1));
  }

  useEffect(() => {
    if (isPlaying && eventIndex < events.length - 1) {
      timerRef.current = setTimeout(() => {
        setEventIndex(i => i + 1);
      }, speed);
    } else if (isPlaying && eventIndex >= events.length - 1) {
      setIsPlaying(false);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, eventIndex, events.length, speed]);

  // Trigger celebration when found
  useEffect(() => {
    if (ev.type === 'found') {
      setShowCelebration(true);
    }
  }, [ev.type]);

  return (
    <div className="visualizer-root">
      <div className="left-panel">
        <h2>Binary Search Visualizer</h2>
        <div className="inputs">
          <label>Array (sorted, comma-separated)</label>
          <input value={arrInput} onChange={e=>setArrInput(e.target.value)} />
          <div className="row">
            <button onClick={()=>{ const a = parseInput(); setArr(a); }}>Apply</button>
            <button onClick={()=>generateRandom(11, 200)}>Random</button>
            <button onClick={presetBest}>Preset Best</button>
            <button onClick={presetWorst}>Preset Worst</button>
          </div>

          <label>Target</label>
          <input value={targetInput} onChange={e=>setTargetInput(e.target.value)} />

          <div className="row">
            <button onClick={run}>Run</button>
            <button onClick={reset}>Reset</button>
          </div>
        </div>

        <div className="controls">
          <button onClick={isPlaying?pause:play}>{isPlaying? 'Pause':'Play'}</button>
          <button onClick={stepBack}>Step Back</button>
          <button onClick={stepForward}>Step Forward</button>
          <label>Speed (ms)</label>
          <input type="range" min="50" max="2000" value={speed} onChange={e=>setSpeed(Number(e.target.value))} />
        </div>

        <div className="state-box">
          <h3>State</h3>
          <p>Event: {ev.type}</p>
          <p>low: {ev.low} &nbsp; high: {ev.high} &nbsp; mid: {ev.mid===null?'-':ev.mid}</p>
          <p>comparedValue: {ev.comparedValue===null?'-':ev.comparedValue}</p>
          <p>comparisons: {ev.comparisonsSoFar}</p>
        </div>
      </div>

      <div className="right-panel">
        <div className="array-view">
          {arr.map((v,i) => {
            const outside = i < ev.low || i > ev.high;
            const isMid = i === ev.mid;
            const isFound = ev.type === 'found' && i === ev.mid;
            return (
              <div key={i} className={`cell ${outside? 'faded':''} ${isMid && !isFound? 'mid':''} ${isFound? 'found':''}`}>
                <div className="val">{v}</div>
                {i===ev.low && <div className="tag">low</div>}
                {i===ev.high && <div className="tag">high</div>}
                {i===ev.mid && !isFound && <div className="tag midtag">mid</div>}
                {isFound && <div className="tag midtag" style={{background: '#10b981'}}>✓ FOUND</div>}
              </div>
            );
          })}
        </div>

        <div className="notes">
          <h4>Notes</h4>
          <p>Binary Search halves the search range each step: O(log n) time.</p>
        </div>
      </div>

      <Celebration 
        show={showCelebration} 
        onComplete={() => setShowCelebration(false)} 
      />
    </div>
  );
}