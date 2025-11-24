import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Plus, Trash2, TrendingUp } from 'lucide-react';
import { Expense } from '../types';
import { analyzeBudget } from '../services/geminiService';

const COLORS = ['#b91c1c', '#1e1b4b', '#78350f', '#059669', '#d97706'];

export const ExpenseTracker: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('飲食');
  const [note, setNote] = useState('');
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('fukuoka_expenses');
    if (saved) {
      setExpenses(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fukuoka_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAdd = () => {
    if (!amount) return;
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toLocaleDateString()
    };
    setExpenses([newExpense, ...expenses]);
    setAmount('');
    setNote('');
  };

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const handleAiAnalysis = async () => {
    if (expenses.length === 0) return;
    setLoadingAi(true);
    const advice = await analyzeBudget(expenses);
    setAiAdvice(advice);
    setLoadingAi(false);
  }

  const data = expenses.reduce((acc, curr) => {
    const existing = acc.find(i => i.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <h2 className="text-xl font-serif text-japan-indigo mb-4 flex items-center">
           <TrendingUp className="mr-2 w-5 h-5"/> 預算管理
        </h2>
        
        <div className="h-64 w-full">
           {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
           ) : (
             <div className="h-full flex items-center justify-center text-stone-400">
               尚無資料
             </div>
           )}
        </div>
        
        <div className="text-center mt-2">
            <span className="text-sm text-stone-500">總支出</span>
            <div className="text-3xl font-bold text-japan-indigo">¥{total.toLocaleString()}</div>
        </div>

        {expenses.length > 0 && (
          <div className="mt-4">
            <button 
              onClick={handleAiAnalysis}
              disabled={loadingAi}
              className="w-full text-xs bg-stone-100 hover:bg-stone-200 text-stone-600 py-2 rounded-lg transition flex justify-center items-center"
            >
              {loadingAi ? 'AI 分析中...' : '✨ AI 記帳助手分析'}
            </button>
            {aiAdvice && (
              <div className="mt-2 p-3 bg-stone-50 text-xs text-stone-700 rounded border border-stone-200 leading-relaxed">
                {aiAdvice}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">金額 (JPY)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-japan-indigo/20 outline-none text-lg font-bold text-japan-indigo"
              placeholder="0"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">分類</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 bg-stone-50 rounded-xl border-none text-sm text-stone-700 outline-none"
              >
                <option>飲食</option>
                <option>交通</option>
                <option>購物</option>
                <option>住宿</option>
                <option>門票</option>
                <option>其他</option>
              </select>
             </div>
             <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">備註</label>
              <input 
                type="text" 
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3 bg-stone-50 rounded-xl border-none text-sm outline-none"
                placeholder="拉麵..."
              />
             </div>
          </div>
          <button 
            onClick={handleAdd}
            className="w-full bg-japan-indigo text-white py-3 rounded-xl font-medium active:scale-95 transition flex items-center justify-center"
          >
            <Plus className="w-5 h-5 mr-2" /> 新增支出
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <div key={expense.id} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-stone-50">
            <div>
              <div className="font-bold text-stone-800">{expense.category}</div>
              <div className="text-xs text-stone-500">{expense.note || expense.date}</div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-japan-indigo">¥{expense.amount.toLocaleString()}</span>
              <button onClick={() => handleDelete(expense.id)} className="text-stone-300 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};