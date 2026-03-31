import { useState, useEffect, useMemo, useCallback } from 'react';

// Helper function to calculate macros from percentages and calories
const calculateMacrosFromPercentage = (
  calories: number,
  proteinPct: number,
  carbsPct: number,
  fatsPct: number
) => {
  // Protein & Carbs: 4 calories per gram, Fats: 9 calories per gram
  const protein = Math.round((calories * (proteinPct / 100)) / 4);
  const carbs = Math.round((calories * (carbsPct / 100)) / 4);
  const fats = Math.round((calories * (fatsPct / 100)) / 9);
  return { protein, carbs, fats };
};

interface UseMacroCalculatorOptions {
  readonly initialProteinPct?: number;
  readonly initialCarbsPct?: number;
  readonly initialFatsPct?: number;
}

export function useMacroCalculator(
  targetCalories: number,
  setValue: (field: 'macros.protein' | 'macros.carbs' | 'macros.fats', value: number) => void,
  options: UseMacroCalculatorOptions = {}
) {
  const {
    initialProteinPct = 35,
    initialCarbsPct = 35,
    initialFatsPct = 30,
  } = options;

  const [proteinPct, setProteinPct] = useState(initialProteinPct);
  const [carbsPct, setCarbsPct] = useState(initialCarbsPct);
  const [fatsPct, setFatsPct] = useState(initialFatsPct);

  const totalPct = useMemo(() => proteinPct + carbsPct + fatsPct, [proteinPct, carbsPct, fatsPct]);
  const isValidTotal = totalPct === 100;

  const calculatedMacros = useMemo(() => {
    if (targetCalories && targetCalories > 0) {
      return calculateMacrosFromPercentage(targetCalories, proteinPct, carbsPct, fatsPct);
    }
    return { protein: 0, carbs: 0, fats: 0 };
  }, [targetCalories, proteinPct, carbsPct, fatsPct]);

  // Update form values when macros change
  useEffect(() => {
    if (targetCalories && targetCalories > 0) {
      setValue('macros.protein', calculatedMacros.protein);
      setValue('macros.carbs', calculatedMacros.carbs);
      setValue('macros.fats', calculatedMacros.fats);
    }
  }, [calculatedMacros, setValue, targetCalories]);

  const handleProteinChange = useCallback((value: number) => {
    setProteinPct(value);
  }, []);

  const handleCarbsChange = useCallback((value: number) => {
    setCarbsPct(value);
  }, []);

  const handleFatsChange = useCallback((value: number) => {
    setFatsPct(value);
  }, []);

  const resetPercentages = useCallback(() => {
    setProteinPct(initialProteinPct);
    setCarbsPct(initialCarbsPct);
    setFatsPct(initialFatsPct);
  }, [initialProteinPct, initialCarbsPct, initialFatsPct]);

  return {
    // Percentages
    proteinPct,
    carbsPct,
    fatsPct,
    totalPct,
    isValidTotal,
    
    // Calculated values
    calculatedMacros,
    
    // Handlers
    handleProteinChange,
    handleCarbsChange,
    handleFatsChange,
    resetPercentages,
  };
}
