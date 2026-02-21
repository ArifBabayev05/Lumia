import React, { useState, useEffect, useRef } from 'react';
import {
    LayoutDashboard, Database, BookOpen, BarChart3, Search, Send, Paperclip,
    TrendingUp, Users, DatabaseZap, Clock, ArrowRight, Upload, Globe, FileText,
    Settings, CheckCircle2, AlertCircle, FileSpreadsheet, Plus, Table, Trash2,
    ChevronRight, BrainCircuit, ExternalLink, Lightbulb
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';

// --- MOCK DATA FOR THE ADVANCED MVP ---
const MOCK_DATA = {
    sales_data: [
        { name: 'Jan', revenue: 45000, users: 1200 },
        { name: 'Feb', revenue: 52000, users: 1450 },
        { name: 'Mar', revenue: 48000, users: 1300 },
        { name: 'Apr', revenue: 61000, users: 1800 },
        { name: 'May', revenue: 55000, users: 1700 },
        { name: 'Jun', revenue: 72000, users: 2100 },
    ],
    sources: [
        { id: 1, type: 'excel', name: 'Q3_Financial_Forecast.xlsx', size: '1.2 MB', records: '1,420', status: 'Synced', lastUpdate: '2 mins ago' },
        { id: 2, type: 'sql', name: 'Production DB (Postgres)', size: '—', records: '1,240,500', status: 'Synced', lastUpdate: '5 mins ago' },
        { id: 3, type: 'api', name: 'Salesforce CRM', size: '—', records: '8,500', status: 'Synced', lastUpdate: '1h ago' },
    ],
    rag_docs: [
        { id: 1, name: 'Sales Playbook 2024.pdf', tokens: '124k', chunks: '450', status: 'Embedded' },
        { id: 2, name: 'Pricing Strategy v2.docx', tokens: '45k', chunks: '120', status: 'Embedded' },
        { id: 3, name: 'Customer Feedback Summary.csv', tokens: '2.1M', chunks: '8,400', status: 'Processing' },
    ]
};

// --- COMPONENTS ---

const Header = ({ title, subtitle, showDeploy = true }) => (
    <header className="header" style={{ height: 'auto', padding: '24px 32px' }}>
        <div>
            <h1 style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.5px' }}>{title}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>{subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div className="header-search">
                <Search size={18} color="#64748b" />
                <input type="text" placeholder="Search data, conversations, or settings..." />
            </div>
            {showDeploy && (
                <button style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)' }}>
                    <Database size={18} /> Deploy Widget
                </button>
            )}
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(45deg, #6366f1, #8b5cf6)', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>AU</div>
        </div>
    </header>
);

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
    <div className="stat-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ padding: '10px', background: `${color}15`, borderRadius: '10px' }}>
                <Icon size={22} color={color} />
            </div>
            <div className={`stat-trend ${trend.startsWith('+') ? 'trend-up' : 'trend-down'}`}>
                {trend} {trend.startsWith('+') ? '↑' : '↓'}
            </div>
        </div>
        <div style={{ marginTop: '16px' }}>
            <div className="stat-val">{value}</div>
            <div className="stat-label">{label}</div>
        </div>
    </div>
);

// --- SEPARATE PAGE VIEWS ---

const DashboardView = () => (
    <div className="content-fade-in">
        <Header title="Business Overview" subtitle="Welcome back, Executive. Here is what happened since your last visit." />

        <div className="dashboard-grid">
            <StatCard icon={Clock} label="Time Saved" value="124.5h" trend="+12.5%" color="#6366f1" />
            <StatCard icon={DatabaseZap} label="Data Points" value="1.24M" trend="+5.2%" color="#8b5cf6" />
            <StatCard icon={Users} label="Active Users" value="892" trend="+3.1%" color="#ec4899" />
        </div>

        <div style={{ padding: '0 32px 32px' }}>
            <div className="viz-card">
                <div className="viz-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 className="viz-title">Revenue Trends over Q1/Q2</h3>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>• Current Year</span>
                        <span style={{ fontSize: '12px', color: '#e2e8f0' }}>• Previous Year</span>
                    </div>
                </div>
                <div style={{ height: 320 }}>
                    <ResponsiveContainer>
                        <AreaChart data={MOCK_DATA.sales_data}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                itemStyle={{ fontWeight: 600 }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="users" stroke="#e2e8f0" strokeWidth={2} fill="transparent" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="stat-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Recommended Actions</h3>
                        <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>View all actions →</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { text: "Launch loyalty program", detail: "Based on churn reduction potential", icon: "🚀" },
                            { text: "Optimize pricing strategy", detail: "North America region analysis", icon: "💰" },
                            { text: "Improve customer support", detail: "High response time detected", icon: "⚡" },
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '12px 16px', border: '1px solid #f1f5f9', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.2s' }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary-light)'} onMouseOut={e => e.currentTarget.style.borderColor = '#f1f5f9'}>
                                <div style={{ fontSize: '20px' }}>{item.icon}</div>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{item.text}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.detail}</div>
                                </div>
                                <ChevronRight size={18} style={{ marginLeft: 'auto', color: '#cbd5e1' }} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="stat-card" style={{ background: '#1e293b', color: 'white', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, background: 'rgba(99, 102, 241, 0.2)', borderRadius: '50%', filter: 'blur(40px)' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ padding: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
                            <BrainCircuit size={20} color="#818cf8" />
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 700 }}>AI Intelligence Center</h3>
                    </div>
                    <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.6', marginBottom: '24px' }}>
                        Lumia has analyzed **2.4M rows** of data today. We identified a potential **14% revenue increase** by shifting Q3 focus to Enterprise clients.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '12px', borderLeft: '3px solid #6366f1' }}>
                            <div style={{ fontSize: '11px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', marginBottom: '4px' }}>Trend Alert</div>
                            <div style={{ fontSize: '13px' }}>Customer acquisition cost is down by 8% in EMEX territory.</div>
                        </div>
                        <button style={{ marginTop: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '10px', borderRadius: '10px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                            Generate Detail Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const DataSourcesView = () => {
    const [isUploading, setIsUploading] = useState(false);

    const handleSimulateUpload = () => {
        setIsUploading(true);
        setTimeout(() => setIsUploading(false), 3000);
    };

    return (
        <div className="content-fade-in">
            <Header title="Data Sources" subtitle="Connect your databases or upload spreadsheets to power your AI." />

            <div style={{ padding: '0 32px 40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 2fr', gap: '32px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div className="upload-container" onClick={handleSimulateUpload}>
                            {isUploading ? (
                                <div>
                                    <div className="pulse" style={{ margin: '0 auto 16px', width: 24, height: 24 }}></div>
                                    <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>Processing File...</h4>
                                    <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Crunching rows and building index</p>
                                </div>
                            ) : (
                                <>
                                    <div style={{ width: 48, height: 48, background: '#f5f3ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', margin: '0 auto 16px' }}>
                                        <Upload size={24} />
                                    </div>
                                    <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>Upload Data</h4>
                                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>Drag Excel, CSV, or JSON files here to instantly chat with them.</p>
                                    <button style={{ background: 'white', border: '1px solid var(--border-color)', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 600 }}>Browse Files</button>
                                </>
                            )}
                        </div>

                        <div className="stat-card" style={{ background: '#f8fafc' }}>
                            <h4 style={{ fontSize: '14px', marginBottom: '16px' }}>Popular Connectors</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                                {[
                                    { name: 'BigQuery', icon: 'bg-blue' },
                                    { name: 'Snowflake', icon: 'bg-sky' },
                                    { name: 'Redshift', icon: 'bg-orange' },
                                    { name: 'Postgres', icon: 'bg-indigo' },
                                    { name: 'MySQL', icon: 'bg-blue' },
                                    { name: 'Oracle', icon: 'bg-red' },
                                ].map((item, i) => (
                                    <div key={i} style={{ padding: '12px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                                        <div style={{ width: 24, height: 24, background: '#f1f5f9', borderRadius: '4px' }}></div>
                                        <span style={{ fontSize: '10px', fontWeight: 600 }}>{item.name}</span>
                                    </div>
                                ))}
                            </div>
                            <button style={{ marginTop: '16px', width: '100%', padding: '10px', borderRadius: '10px', background: 'white', border: '1px solid var(--border-color)', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <Plus size={16} /> Add Connection
                            </button>
                        </div>
                    </div>

                    <div style={{ background: 'white', borderRadius: var(--radius-lg), border: '1px solid var(--border-color)', padding: '24px'}}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Active Connections (3)</h3>
                        <button style={{ padding: '6px 12px', borderRadius: '8px', background: '#f1f5f9', border: 'none', fontSize: '12px', fontWeight: 600 }}>Refresh All</button>
                    </div>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Source</th>
                                <th>Records</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_DATA.sources.map(src => (
                                <tr key={src.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: 32, height: 32, borderRadius: '8px', background: src.type === 'excel' ? '#ecfdf5' : src.type === 'sql' ? '#eff6ff' : '#f5f3ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {src.type === 'excel' ? <FileSpreadsheet size={16} color="#10b981" /> : src.type === 'sql' ? <Database size={16} color="#3b82f6" /> : <Globe size={16} color="#6366f1" />}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '14px' }}>{src.name}</div>
                                                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{src.type.toUpperCase()} • Last sync {src.lastUpdate}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><div style={{ fontWeight: 500 }}>{src.records}</div></td>
                                    <td><span className="badge badge-success">Synced</span></td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <Settings size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                                            <Trash2 size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div style={{ marginTop: '32px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '16px' }}>Data Preview: Q3_Financial_Forecast.xlsx</div>
                        <div style={{ background: '#fcfdfe', border: '1px solid #f1f5f9', borderRadius: '12px', overflow: 'hidden' }}>
                            <table className="data-table" style={{ marginTop: 0, fontSize: '12px' }}>
                                <thead>
                                    <tr>
                                        <th style={{ padding: '8px 16px' }}>Date</th>
                                        <th style={{ padding: '8px 16px' }}>Region</th>
                                        <th style={{ padding: '8px 16px' }}>Product Line</th>
                                        <th style={{ padding: '8px 16px' }}>Revenue</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '8px 16px' }}>2024-10-01</td>
                                        <td style={{ padding: '8px 16px' }}>North America</td>
                                        <td style={{ padding: '8px 16px' }}><span style={{ color: '#6366f1', fontWeight: 600 }}>Enterprise</span></td>
                                        <td style={{ padding: '8px 16px' }}>$124,500.00</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '8px 16px' }}>2024-10-02</td>
                                        <td style={{ padding: '8px 16px' }}>EMEA</td>
                                        <td style={{ padding: '8px 16px' }}><span style={{ color: '#f59e0b', fontWeight: 600 }}>SMB</span></td>
                                        <td style={{ padding: '8px 16px' }}>$42,100.00</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div style={{ padding: '10px 16px', background: 'white', textAlign: 'right', borderTop: '1px solid #f1f5f9' }}>
                                <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>View Full Table</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div >
  );
};

const KnowledgeBaseView = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: 'ai',
            content: 'Hello! I have read your **Sales Playbook** and **Pricing docs**. I can also query the SQL database. What would you like to know?',
            timestamp: new Date().toISOString()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isThinking]);

    const handleSend = () => {
        if (!inputValue.trim()) return;
        const userMsg = { id: Date.now(), role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsThinking(true);

        // AI SIMULATION
        setTimeout(() => {
            setIsThinking(false);
            let aiResponse = {
                id: Date.now() + 1,
                role: 'ai',
                timestamp: new Date().toISOString(),
                citations: ['Sales Playbook 2024.pdf', 'Production DB']
            };

            if (inputValue.toLowerCase().includes('satış') || inputValue.toLowerCase().includes('keçən ay')) {
                aiResponse.content = "Keçən ayın satış məlumatlarını Production DB-dən çəkdim. Bazar günü üzrə ümumi gəlir **54,250 AZN** olub. Satış komandası üçün 'High Ticket' strategiyası uğurla tətbiq olunur. Budur həftəlik trend:";
                aiResponse.viz = { type: 'bar', data: MOCK_DATA.sales_data.slice(0, 4), title: 'KEÇƏN AYIN HƏFTƏLİK SATIŞ DİNAMİKASI' };
            } else if (inputValue.toLowerCase().includes('strategiya') || inputValue.toLowerCase().includes('pricing')) {
                aiResponse.content = "Sizin qeyd etdiyiniz 'Pricing Strategy' sənədinə əsasən, SMB müştəriləri üçün 15% endirim kampaniyası planlaşdırılıb. Lakin cari dataya baxdıqda, gəlirin 60%-i Enterprise müştərilərdən gəlir. Tövsiyə edirəm ki, resursları bu istiqamətə yönəldək.";
                aiResponse.citations = ['Pricing Strategy v2.docx'];
            } else {
                aiResponse.content = "Bununla bağlı datanı həm sənədlərdə, həm də DB-də yoxladım. Görünür ki, xüsusi bir anomaliya yoxdur. Başqa nəyi analiz etmək istərdiniz?";
            }
            setMessages(prev => [...prev, aiResponse]);
        }, 1500);
    };

    return (
        <div className="content-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Header title="Knowledge Base & Chat" subtitle="Manage RAG documents and test your bot." showDeploy={false} />

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', flex: 1, overflow: 'hidden', padding: '0 32px 32px' }}>
                {/* Left: Document Management */}
                <div style={{ borderRight: '1px solid #f1f5f9', paddingRight: '24px', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Sources Context</h3>
                        <button style={{ padding: '6px 12px', borderRadius: '8px', background: 'var(--primary)', color: 'white', border: 'none', fontSize: '11px', fontWeight: 600 }}>Add Source</button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {MOCK_DATA.rag_docs.map(doc => (
                            <div key={doc.id} style={{ padding: '16px', background: 'white', border: '1px solid #f1f5f9', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: '8px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <FileText size={18} color="#64748b" />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '14px', fontWeight: 600 }}>{doc.name}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{doc.tokens} tokens • {doc.chunks} chunks</div>
                                    </div>
                                    <span className={`badge ${doc.status === 'Embedded' ? 'badge-success' : 'badge-progress'}`}>
                                        {doc.status}
                                    </span>
                                </div>
                                {doc.status === 'Processing' && (
                                    <div style={{ marginTop: '12px', height: '4px', background: '#f1f5f9', borderRadius: '2px', overflow: 'hidden' }}>
                                        <div style={{ width: '65%', height: '100%', background: 'var(--primary)' }}></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '24px', padding: '16px', borderRadius: '12px', background: 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)', border: '1px solid #e0e7ff' }}>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                            <Lightbulb size={18} color="var(--primary)" />
                            <span style={{ fontSize: '13px', fontWeight: 700 }}>AI Tip</span>
                        </div>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                            Combining your "Sales Playbook" with "Production DB" allows the AI to calculate real-world ROI against your defined sales targets.
                        </p>
                    </div>
                </div>

                {/* Right: Chat Interface */}
                <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '24px', position: 'relative' }}>
                    <div className="messages-container" style={{ paddingBottom: '120px' }}>
                        {messages.map(msg => (
                            <div key={msg.id} className={`message ${msg.role}`}>
                                <div className={`avatar ${msg.role}`} style={{ width: 32, height: 32 }}>
                                    {msg.role === 'ai' ? <BrainCircuit size={16} /> : <Users size={16} />}
                                </div>
                                <div className="message-content" style={msg.role === 'user' ? { display: 'flex', flexDirection: 'column', alignItems: 'flex-end' } : {}}>
                                    <div className="message-bubble" style={{ padding: '12px 16px' }}>
                                        {msg.content}
                                    </div>
                                    {msg.citations && (
                                        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                                            {msg.citations.map((c, i) => (
                                                <div key={i} className="citation-chip">
                                                    <ExternalLink size={10} /> {c}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {msg.viz && (
                                        <div className="viz-card" style={{ padding: '16px', minHeight: 250, marginTop: '12px' }}>
                                            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '12px' }}>{msg.viz.title}</div>
                                            <div style={{ height: 180 }}>
                                                <ResponsiveContainer>
                                                    <BarChart data={msg.viz.data}>
                                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                                        <Bar dataKey="revenue" fill="#1e293b" radius={[4, 4, 0, 0]} barSize={30} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <div style={{ textAlign: 'right', marginTop: '10px' }}>
                                                <button style={{ fontSize: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}>Başqa diaqramlar ilə göstər</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isThinking && (
                            <div className="ai-thinking">
                                <div className="pulse"></div>
                                Lumia is searching documents and querying SQL...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="input-area-fixed" style={{ width: 'calc(100% - 48px)', bottom: '0' }}>
                        <div className="chat-input-wrapper" style={{ border: '1px solid #e0e7ff', background: '#f8fafc' }}>
                            <Paperclip size={20} color="#64748b" style={{ cursor: 'pointer' }} />
                            <input
                                type="text"
                                placeholder="Ask a question about your documents or databases..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                style={{ background: 'transparent' }}
                            />
                            <button className="send-btn" onClick={handleSend}>
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="logo" style={{ color: '#000', marginBottom: '32px' }}>
                    <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <BrainCircuit size={20} color="white" />
                    </div>
                    Lumia
                </div>

                <div style={{ marginBottom: '12px', fontSize: '11px', fontWeight: 700, color: '#94a3b8', paddingLeft: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Workspace</div>
                <div style={{ marginBottom: '32px', padding: '10px 12px', background: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <div style={{ width: 24, height: 24, background: '#6366f1', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontWeight: 700 }}>T</div>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>TechCorp Inc.</span>
                </div>

                <nav className="sidebar-nav">
                    <a href="#" className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                        <LayoutDashboard size={18} /> Dashboard
                    </a>
                    <a href="#" className={`nav-item ${activeTab === 'sources' ? 'active' : ''}`} onClick={() => setActiveTab('sources')}>
                        <Database size={18} /> Data Sources
                    </a>
                    <a href="#" className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
                        <BookOpen size={18} /> Knowledge Base (RAG)
                    </a>
                    <a href="#" className="nav-item">
                        <BarChart3 size={18} /> Chat Analytics
                    </a>
                </nav>

                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <a href="#" className="nav-item">
                        <Settings size={18} /> Project Settings
                    </a>
                    <div style={{ marginTop: '12px', padding: '12px', background: '#f5f3ff', borderRadius: '12px', border: '1px solid #e0e7ff' }}>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>Enterprise Plan</div>
                        <div style={{ fontSize: '11px', color: '#6366f1' }}>Using 1.2M / 10M rows</div>
                        <div style={{ marginTop: '8px', height: '4px', background: '#e0e7ff', borderRadius: '2px' }}>
                            <div style={{ width: '12%', height: '100%', background: 'var(--primary)' }}></div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {activeTab === 'dashboard' && <DashboardView />}
                {activeTab === 'sources' && <DataSourcesView />}
                {activeTab === 'chat' && <KnowledgeBaseView />}
            </main>
        </div>
    );
};

export default App;
