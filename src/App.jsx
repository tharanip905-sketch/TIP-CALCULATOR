import { useEffect, useMemo, useRef, useState } from 'react';
import { BillInput } from './components/BillInput';
import { Header } from './components/Header';
import { PeopleCounter } from './components/PeopleCounter';
import { ResultsPanel } from './components/ResultsPanel';
import { TipSelector } from './components/TipSelector';
import {
  calculateTipBreakdown,
  DEFAULT_CALCULATOR_STATE,
  formatCopySummary,
  parseBillInput,
  parsePeopleInput,
  parseTipInput,
} from './utils/calculator';

export default function App() {
  const [billInput, setBillInput] = useState(DEFAULT_CALCULATOR_STATE.billInput);
  const [selectedPreset, setSelectedPreset] = useState(
    DEFAULT_CALCULATOR_STATE.selectedPreset,
  );
  const [customTipInput, setCustomTipInput] = useState(
    DEFAULT_CALCULATOR_STATE.customTipInput,
  );
  const [isCustomTip, setIsCustomTip] = useState(
    DEFAULT_CALCULATOR_STATE.isCustomTip,
  );
  const [peopleInput, setPeopleInput] = useState(
    DEFAULT_CALCULATOR_STATE.peopleInput,
  );
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const billState = useMemo(() => parseBillInput(billInput), [billInput]);
  const tipState = useMemo(
    () => parseTipInput(customTipInput, selectedPreset, isCustomTip),
    [customTipInput, selectedPreset, isCustomTip],
  );
  const peopleState = useMemo(() => parsePeopleInput(peopleInput), [peopleInput]);

  const hasErrors = Boolean(billState.error || tipState.error || peopleState.error);

  const results = useMemo(
    () =>
      calculateTipBreakdown({
        billAmount: billState.value,
        tipPercentage: tipState.value,
        peopleCount: peopleState.value,
        isValid: !hasErrors,
      }),
    [billState.value, tipState.value, peopleState.value, hasErrors],
  );

  const isDirty =
    billInput !== DEFAULT_CALCULATOR_STATE.billInput ||
    selectedPreset !== DEFAULT_CALCULATOR_STATE.selectedPreset ||
    customTipInput !== DEFAULT_CALCULATOR_STATE.customTipInput ||
    isCustomTip !== DEFAULT_CALCULATOR_STATE.isCustomTip ||
    peopleInput !== DEFAULT_CALCULATOR_STATE.peopleInput;

  const handleSelectPreset = (preset) => {
    setSelectedPreset(preset);
    setIsCustomTip(false);
    setCustomTipInput('');
  };

  const handleCustomTipChange = (value) => {
    setIsCustomTip(true);
    setCustomTipInput(value);
  };

  const handleCustomFocus = () => {
    setIsCustomTip(true);
  };

  const handleDecrementPeople = () => {
    const next = peopleState.isValid ? Math.max(1, peopleState.value - 1) : 1;
    setPeopleInput(String(next));
  };

  const handleIncrementPeople = () => {
    const next = peopleState.isValid ? Math.min(100, peopleState.value + 1) : 1;
    setPeopleInput(String(next));
  };

  const handleReset = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setBillInput(DEFAULT_CALCULATOR_STATE.billInput);
    setSelectedPreset(DEFAULT_CALCULATOR_STATE.selectedPreset);
    setCustomTipInput(DEFAULT_CALCULATOR_STATE.customTipInput);
    setIsCustomTip(DEFAULT_CALCULATOR_STATE.isCustomTip);
    setPeopleInput(DEFAULT_CALCULATOR_STATE.peopleInput);
    setCopied(false);
  };

  const handleCopyResults = async () => {
    if (hasErrors || billState.value <= 0) {
      return;
    }

    const summary = formatCopySummary({
      billAmount: billState.value,
      tipPercentage: tipState.value,
      peopleCount: peopleState.value,
      results,
    });

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const helper = document.createElement('textarea');
        helper.value = summary;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-[#0B0B0F] px-4 py-8 sm:px-6 lg:px-8">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#A855F7]/12 blur-[130px]"
      />

      <main className="animate-fade-slide-up relative z-10 w-full max-w-4xl">
        <Header />

        <div className="rounded-3xl border border-white/10 bg-[#17171F] p-5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85),0_0_50px_-20px_rgba(168,85,247,0.2)] sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Inputs */}
            <section
              aria-label="Bill and tip inputs"
              className="flex flex-col justify-between space-y-6 lg:col-span-6"
            >
              <BillInput
                value={billInput}
                onChange={setBillInput}
                onClear={() => setBillInput('')}
                error={billState.error}
              />

              <TipSelector
                selectedPreset={selectedPreset}
                customTipInput={customTipInput}
                isCustomTip={isCustomTip}
                activeTipValue={tipState.value}
                error={tipState.error}
                onSelectPreset={handleSelectPreset}
                onCustomTipChange={handleCustomTipChange}
                onCustomFocus={handleCustomFocus}
              />

              <PeopleCounter
                peopleInput={peopleInput}
                peopleCount={peopleState.value}
                error={peopleState.error}
                onChange={setPeopleInput}
                onDecrement={handleDecrementPeople}
                onIncrement={handleIncrementPeople}
              />
            </section>

            {/* Right Column: Calculation Results */}
            <div className="lg:col-span-6">
              <ResultsPanel
                results={results}
                tipPercentage={tipState.value}
                peopleCount={peopleState.value}
                hasErrors={hasErrors}
                hasBill={billState.value > 0}
                isDirty={isDirty}
                copied={copied}
                onCopy={handleCopyResults}
                onReset={handleReset}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
