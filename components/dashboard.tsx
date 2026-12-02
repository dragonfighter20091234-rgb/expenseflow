"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, CircleHelp, CreditCard, Download, Ellipsis, FileText, Filter, Home, Plus, Search, Settings2, Sparkles, Trash2, Wallet, X } from "lucide-react";
import { budgetProgress, categories, csvFor, summarize, type Transaction } from "@/lib/domain";
import { demoBudgets, demoTransactions } from "@/lib/demo-data";

const money = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
const tone: Record<string, string> = { "Food & drink": "peach", Transport: "blue", Shopping: "violet", Bills: "mint", Health: "rose", Entertainment: "gold", Salary: "green", Other: "gray" };
const iconFor: Record<string, string> = { "Food & drink": "✳", Transport: "↗", Shopping: "◇", Bills: "⌂", Health: "✚", Entertainment: "♫", Salary: "↙", Other: "•" };

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(demoTransactions);
  const [hydrated, setHydrated] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All activity");
  const [notice, setNotice] = useState("");
  const summary = useMemo(() => summarize(transactions), [transactions]);
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const chartMax = Math.max(10000, Math.ceil(Math.max(summary.income, summary.expenses) / 10000) * 10000);
  const chartTicks = Array.from({ length: 5 }, (_, i) => Math.round(chartMax * (1 - i / 4)));
  const chartPoints = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dayRows = transactions.filter((row) => {
      const date = new Date(row.occurredAt);
      return date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear() && date.getDate() === day;
    });
    const income = dayRows.filter((row) => row.type === "INCOME").reduce((sum, row) => sum + row.amount, 0);
    const expenses = dayRows.filter((row) => row.type === "EXPENSE").reduce((sum, row) => sum + row.amount, 0);
    return { income, expenses };
  }).reduce<{ income: number; expenses: number; incomePoints: string[]; spendingPoints: string[] }>((result, item, index) => {
    result.income += item.income; result.expenses += item.expenses;
    const x = (index / Math.max(1, daysInMonth - 1)) * 660;
    result.incomePoints.push(`${index === 0 ? "M" : "L"}${x.toFixed(1)} ${(164 - result.income / chartMax * 150).toFixed(1)}`);
    result.spendingPoints.push(`${index === 0 ? "M" : "L"}${x.toFixed(1)} ${(164 - result.expenses / chartMax * 150).toFixed(1)}`);
    return result;
  }, { income: 0, expenses: 0, incomePoints: [], spendingPoints: [] });
  const cashFlowPath = chartPoints.incomePoints.join(" ");
  const spendingPath = chartPoints.spendingPoints.join(" ");
  const xLabels = [1, 5, 10, 15, 20, 25, daysInMonth].filter((day, i, arr) => arr.indexOf(day) === i && day <= daysInMonth);
  const donutSegments = summary.byCategory.slice(0, 4).map((item, index, all) => ({
    ...item,
    color: ["#83a88a", "#e6b18f", "#a89bc8", "#9bb5c6"][index],
    length: summary.expenses ? Math.max(0, (item.amount / summary.expenses) * 364 - 2) : 0,
    offset: summary.expenses ? -(all.slice(0, index).reduce((sum, previous) => sum + previous.amount, 0) / summary.expenses) * 364 : 0,
  }));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { const saved = localStorage.getItem("expenseflow:transactions:v1"); if (saved) setTransactions(JSON.parse(saved) as Transaction[]); }
      catch { localStorage.removeItem("expenseflow:transactions:v1"); }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem("expenseflow:transactions:v1", JSON.stringify(transactions)); }, [transactions, hydrated]);

  const visible = transactions.filter((row) => {
    const matchesSearch = `${row.title} ${row.category}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter === "All activity" || (filter === "Income" ? row.type === "INCOME" : row.type === "EXPENSE");
    return matchesSearch && matchesType;
  }).sort((a, b) => b.occurredAt.localeCompare(a.occurredAt));

  function addTransaction(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const row: Transaction = { id: crypto.randomUUID(), title: String(form.get("title")), amount: Number(form.get("amount")), type: String(form.get("type")) as Transaction["type"], category: String(form.get("category")), occurredAt: new Date(`${form.get("date")}T12:00:00`).toISOString(), note: String(form.get("note") || "") };
    setTransactions((current) => [row, ...current]); setDialog(false); setNotice("Transaction added"); window.setTimeout(() => setNotice(""), 2400);
  }
  function exportCsv() {
    const blob = new Blob([csvFor(visible)], { type: "text/csv;charset=utf-8" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "expenseflow-transactions.csv"; link.click(); URL.revokeObjectURL(url);
  }
  const monthLabel = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date());

  return <main className="app-shell">
    <aside className="sidebar">
      <a href="#overview" className="brand"><span className="brand-mark"><Wallet size={19} strokeWidth={2.1} /></span><span>expense<span>flow</span></span></a>
      <div className="workspace"><div className="workspace-avatar">A</div><div><strong>Personal space</strong><small>Free plan</small></div><ChevronDown size={15} /></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation"><a className="active" href="#overview"><Home size={17} />Overview</a><a href="#transactions"><CreditCard size={17} />Transactions<span className="nav-count">{transactions.length}</span></a><a href="#budgets"><Wallet size={17} />Budgets</a><a href="#reports"><FileText size={17} />Reports</a></nav>
      <div className="side-bottom"><div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><strong>A little more clarity</strong><p>Set a monthly intention and make room for what matters.</p><a href="#budgets">Explore budgets <span>↗</span></a></div><a href="#settings" className="utility-link"><Settings2 size={16} />Settings</a><a href="#help" className="utility-link"><CircleHelp size={16} />Help & feedback</a><div className="profile"><div className="profile-photo">AS</div><div><strong>Aadithyan S</strong><small>Personal account</small></div><Ellipsis size={18} /></div></div>
    </aside>

    <section className="main-area" id="overview">
      <header className="topbar"><div className="crumb">Your money <span>/</span> <strong>Overview</strong></div><div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={17} /><i /></button><button className="help-button"><CircleHelp size={16} /> Help center</button><div className="profile-photo small">AS</div></div></header>
      <div className="page-content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> YOUR FINANCIAL SNAPSHOT</div><h1>Good morning, Aadithyan <span>✦</span></h1><p className="subtitle">A clear picture of where your money is going.</p></div><div className="welcome-actions"><button className="outline-button"><CalendarDays size={16} />{monthLabel}<ChevronDown size={14} /></button><button className="primary-button" onClick={() => setDialog(true)}><Plus size={17} />Add transaction</button></div></div>

        <section className="metric-grid" aria-label="Monthly totals">
          <article className="metric-card balance-card"><div className="metric-top"><span>Available balance</span><button aria-label="Balance options"><Ellipsis size={19} /></button></div><div className="metric-value">{money(summary.income - summary.expenses)}</div><div className="metric-foot"><span className="trend-pill"><ArrowUpRight size={13} /> 8.4%</span><span>vs. last month</span><div className="mini-bars">{[34,48,40,58,43,68,60,78,54,71,85,66].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div></article>
          <article className="metric-card"><div className="metric-top"><span>Income this month</span><span className="metric-icon income-icon"><ArrowDownLeft size={16} /></span></div><div className="metric-value">{money(summary.income)}</div><div className="metric-foot"><span className="good-copy"><ArrowUpRight size={13} /> 12.6%</span><span>vs. last month</span></div><div className="metric-rule"><i className="income-rule" /></div></article>
          <article className="metric-card"><div className="metric-top"><span>Spent this month</span><span className="metric-icon expense-icon"><ArrowUpRight size={16} /></span></div><div className="metric-value">{money(summary.expenses)}</div><div className="metric-foot"><span className="good-copy"><ArrowDownLeft size={13} /> 3.2%</span><span>vs. last month</span></div><div className="metric-rule"><i className="expense-rule" /></div></article>
          <article className="metric-card"><div className="metric-top"><span>Saved this month</span><span className="metric-icon save-icon"><Sparkles size={15} /></span></div><div className="metric-value">{money(summary.saved)}</div><div className="metric-foot"><span className="neutral-copy">{summary.income ? Math.round((summary.saved / summary.income) * 100) : 0}%</span><span>of your income</span></div><div className="metric-rule"><i className="save-rule" /></div></article>
        </section>

        <section className="insights-grid" id="reports">
          <article className="panel cashflow-panel"><div className="panel-heading"><div><h2>Cash flow</h2><p>Your income and expenses over time</p></div><button className="select-button">This month <ChevronDown size={14} /></button></div><div className="chart-legend"><span><i className="legend-income" />Income</span><span><i className="legend-spending" />Spending</span><strong><span className="legend-period">THIS MONTH</span>{money(summary.income - summary.expenses)}</strong></div><div className="chart-wrap"><div className="y-axis">{chartTicks.map((tick) => <span key={tick}>{tick === 0 ? "₹0" : `₹${Math.round(tick / 1000)}k`}</span>)}</div><div className="chart"><div className="chart-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 660 168" preserveAspectRatio="none" role="img" aria-label="Cumulative income and expense totals by day"><defs><linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#95bc9c" stopOpacity=".23"/><stop offset="1" stopColor="#95bc9c" stopOpacity="0"/></linearGradient></defs><path d={`${cashFlowPath} L660 164 L0 164 Z`} fill="url(#incomeFill)"/><path d={cashFlowPath} fill="none" stroke="#6f9e77" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d={spendingPath} fill="none" stroke="#d6a187" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" strokeLinejoin="round"/></svg><div className="x-axis">{xLabels.map((day) => <span key={day}>{day} {new Intl.DateTimeFormat("en", { month: "short" }).format(today)}</span>)}</div></div></div></article>
          <article className="panel spending-panel"><div className="panel-heading"><div><h2>Spending breakdown</h2><p>Where it went this month</p></div><button className="more-button" aria-label="More options"><Ellipsis size={20} /></button></div><div className="spending-content"><div className="donut-wrap"><svg viewBox="0 0 160 160" role="img" aria-label="Spending by category"><circle cx="80" cy="80" r="58" fill="none" stroke="#f0eee8" strokeWidth="16"/>{donutSegments.map((segment) => <circle key={segment.category} cx="80" cy="80" r="58" fill="none" stroke={segment.color} strokeWidth="16" strokeDasharray={`${segment.length} 365`} strokeDashoffset={segment.offset} transform="rotate(-90 80 80)"/>)}</svg><div className="donut-label"><strong>{money(summary.expenses)}</strong><span>TOTAL SPENT</span></div></div><div className="category-legend">{summary.byCategory.slice(0, 4).map((item, index) => <div key={item.category}><span><i className={`dot dot-${index}`} />{item.category}</span><strong>{money(item.amount)}</strong></div>)}</div></div><a href="#transactions" className="text-link">View all spending <span>↗</span></a></article>
        </section>

        <section className="lower-grid">
          <article className="panel transactions-panel" id="transactions"><div className="panel-heading transaction-heading"><div><h2>Recent transactions</h2><p>Your latest money moves</p></div><button className="text-link" onClick={() => setFilter(filter === "All activity" ? "Expense" : "All activity")}>{filter === "All activity" ? "View all" : "Show all"} <span>↗</span></button></div><div className="table-toolbar"><label className="search-box"><Search size={15} /><input aria-label="Search transactions" placeholder="Search transactions" value={search} onChange={(event) => setSearch(event.target.value)} /></label><button className="filter-button" onClick={() => setFilter(filter === "All activity" ? "Expense" : filter === "Expense" ? "Income" : "All activity")}><Filter size={14} />{filter}<ChevronDown size={13} /></button><button className="filter-button export-button" onClick={exportCsv}><Download size={14} />Export</button></div><div className="transaction-table"><div className="table-head"><span>TRANSACTION</span><span>CATEGORY</span><span>DATE</span><span>AMOUNT</span></div>{visible.slice(0, 5).map((row) => <div className="transaction-row" key={row.id}><div className="transaction-name"><span className={`category-icon ${tone[row.category] ?? "gray"}`}>{iconFor[row.category] ?? "•"}</span><div><strong>{row.title}</strong><small>{row.note || (row.type === "INCOME" ? "Money in" : "Card ending in 2841")}</small></div></div><span className="category-name">{row.category}</span><span className="date-name">{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(row.occurredAt))}</span><div className="amount-cell"><strong className={`amount ${row.type === "INCOME" ? "positive" : ""}`}>{row.type === "INCOME" ? "+" : "−"}{money(row.amount)}</strong><button aria-label={`Delete ${row.title}`} title="Delete transaction" onClick={() => setTransactions((current) => current.filter((item) => item.id !== row.id))}><Trash2 size={13} /></button></div></div>)}{visible.length === 0 && <div className="empty-state">No transactions match that search.</div>}</div><button className="mobile-export" onClick={exportCsv}><Download size={14} /> Export transactions CSV</button></article>
          <article className="panel budgets-panel" id="budgets"><div className="panel-heading"><div><h2>Monthly budgets</h2><p>A little plan goes a long way</p></div><button className="more-button" aria-label="Budget options"><Ellipsis size={20} /></button></div><div className="budget-overview"><span className="budget-ring"><span><strong>{Math.min(100, Math.round((summary.expenses / demoBudgets.reduce((n, b) => n + b.limit, 0)) * 100))}%</strong></span></span><div><small>MONTHLY SPENDING</small><strong>{money(summary.expenses)} <em>of {money(demoBudgets.reduce((n, b) => n + b.limit, 0))}</em></strong><span className="budget-remaining">{money(Math.max(0, demoBudgets.reduce((n, b) => n + b.limit, 0) - summary.expenses))} remaining</span></div></div><div className="budget-list">{demoBudgets.map((budget, i) => { const progress = budgetProgress(budget, transactions); return <div className="budget-item" key={budget.category}><div className="budget-meta"><span><i className={`budget-icon budget-${i}`}>{iconFor[budget.category]}</i>{budget.category}</span><strong>{money(progress.spent)} <em>/ {money(budget.limit)}</em></strong></div><div className="progress-track"><i className={`progress-fill fill-${i}`} style={{ width: `${progress.percent}%` }} /></div><small className={progress.over ? "over-budget" : ""}>{progress.over ? "Over budget" : `${money(budget.limit - progress.spent)} left`}</small></div>; })}</div><button className="budget-link" onClick={() => setNotice("Budget editing is coming soon")}>Manage budgets <span>↗</span></button></article>
        </section>
        <footer className="page-footer"><span>Made for a little more peace of mind <span className="footer-heart">♥</span></span><span>Demo changes stay in this browser <span className="privacy-dot">●</span></span></footer>
      </div>
    </section>
    {notice && <div className="toast"><Check size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={14} /></button></div>}
    {dialog && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(false); }}><form className="transaction-modal" onSubmit={addTransaction}><div className="modal-heading"><div><span className="eyebrow">YOUR MONEY, YOUR WAY</span><h2>Add a transaction</h2></div><button type="button" className="icon-button" onClick={() => setDialog(false)} aria-label="Close"><X size={19} /></button></div><div className="type-switch"><label><input type="radio" name="type" value="EXPENSE" defaultChecked /><span>Expense</span></label><label><input type="radio" name="type" value="INCOME" /><span>Income</span></label></div><label className="form-field">What was it for?<input name="title" placeholder="e.g. Weekend groceries" required maxLength={100} autoFocus /></label><div className="form-row"><label className="form-field">Amount (₹)<input name="amount" type="number" min="1" step="0.01" placeholder="0.00" required /></label><label className="form-field">Category<select name="category">{categories.map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="form-row"><label className="form-field">Date<input name="date" type="date" defaultValue={new Date().toISOString().slice(0, 10)} required /></label><label className="form-field">Note <span>(optional)</span><input name="note" placeholder="Add a little detail" maxLength={500} /></label></div><div className="modal-actions"><button type="button" className="outline-button" onClick={() => setDialog(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16} />Save transaction</button></div></form></div>}
  </main>;
}
