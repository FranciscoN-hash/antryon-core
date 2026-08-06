import React, { useState } from 'react';
import {
  Terminal,
  Activity,
  Cpu,
  Shield,
  ArrowUpRight,
  Database,
  LayoutGrid,
  KeyRound,
  Webhook,
  Gauge,
  ScrollText,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Visão Geral', icon: LayoutGrid },
  { id: 'endpoints', label: 'Endpoints', icon: Database },
  { id: 'keys', label: 'Chaves & Auth', icon: KeyRound },
  { id: 'webhooks', label: 'Webhooks', icon: Webhook },
  { id: 'limits', label: 'Rate Limits', icon: Gauge },
  { id: 'logs', label: 'Logs', icon: ScrollText },
];

function SidebarItem({ item, isActive, collapsed, onClick }) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      className={`group relative w-full flex items-center ${
        collapsed ? 'justify-center' : 'justify-start'
      } gap-3 px-3 py-2.5 rounded-md text-xs transition-colors duration-150 ${
        isActive
          ? 'bg-[#111111] text-[#EDEDED]'
          : 'text-[#888888] hover:text-[#EDEDED] hover:bg-[#111111]/60'
      }`}
    >
      {/* indicador de item ativo */}
      <span
        className={`absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full transition-opacity duration-150 ${
          isActive ? 'bg-[#0047FF] opacity-100' : 'opacity-0'
        }`}
      />
      <Icon className="w-4 h-4 shrink-0" />
      {!collapsed && (
        <span className="truncate tracking-wide uppercase text-[11px] font-medium">
          {item.label}
        </span>
      )}
    </button>
  );
}

function PanelHeader({ title, subtitle }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-[#888888] mt-1">{subtitle}</p>
      </div>
      <button className="bg-[#EDEDED] text-[#0A0A0A] text-xs font-medium px-4 py-2 rounded hover:bg-white transition-all flex items-center space-x-2">
        <span>Implantar Novo Agente</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function OverviewPanel() {
  return (
    <>
      <PanelHeader
        title="Observabilidade do Sistema"
        subtitle="Agentes autônomos e métricas de infraestrutura em tempo real."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="border border-[#232323] p-5 rounded-xl bg-[#0A0A0A]">
          <div className="flex items-center justify-between text-[#888888] mb-3">
            <span className="text-xs uppercase tracking-wider">Agentes Ativos</span>
            <Cpu className="w-4 h-4 text-[#EDEDED]" />
          </div>
          <div className="text-3xl font-semibold tracking-tight">1.024</div>
          <div className="text-xs text-[#0047FF] mt-2 flex items-center space-x-1">
            <span>+12,3% na última hora</span>
          </div>
        </div>

        <div className="border border-[#232323] p-5 rounded-xl bg-[#0A0A0A]">
          <div className="flex items-center justify-between text-[#888888] mb-3">
            <span className="text-xs uppercase tracking-wider">Throughput da API</span>
            <Activity className="w-4 h-4 text-[#EDEDED]" />
          </div>
          <div className="text-3xl font-semibold tracking-tight">45,2k req/s</div>
          <div className="text-xs text-[#888888] mt-2">Distribuição de carga estável</div>
        </div>

        <div className="border border-[#232323] p-5 rounded-xl bg-[#0A0A0A]">
          <div className="flex items-center justify-between text-[#888888] mb-3">
            <span className="text-xs uppercase tracking-wider">Segurança & Conformidade</span>
            <Shield className="w-4 h-4 text-[#EDEDED]" />
          </div>
          <div className="text-3xl font-semibold tracking-tight">100%</div>
          <div className="text-xs text-[#888888] mt-2">Nenhuma anomalia detectada</div>
        </div>
      </div>

      <div className="border border-[#232323] rounded-xl overflow-hidden bg-[#0A0A0A]">
        <div className="border-b border-[#232323] px-4 py-3 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-[#888888]" />
            <span className="text-xs font-mono text-[#888888]">antryon-core-engine://live-stream</span>
          </div>
          <span className="text-xs text-[#0047FF] font-mono">LIVE</span>
        </div>
        <div className="p-4 font-mono text-xs space-y-2 text-[#C0C0C0]">
          <div className="flex space-x-3">
            <span className="text-[#555555]">[19:43:22]</span>
            <span className="text-[#0047FF]">INFO</span>
            <span>[Core] Inicializando malha de agentes multi-tenant... OK</span>
          </div>
          <div className="flex space-x-3">
            <span className="text-[#555555]">[19:43:23]</span>
            <span className="text-[#0047FF]">INFO</span>
            <span>[Flow] Conectado ao adaptador do banco de dados de logística (Instância SAP A)</span>
          </div>
          <div className="flex space-x-3">
            <span className="text-[#555555]">[19:43:25]</span>
            <span className="text-[#EDEDED]">SUCCESS</span>
            <span>[Agent-902] Processou um lote de 450 documentos com 99,8% de precisão.</span>
          </div>
        </div>
      </div>
    </>
  );
}

function EndpointsPanel() {
  const endpoints = [
    { method: 'GET', path: '/v1/agents', status: 'saudável', latency: '11ms' },
    { method: 'POST', path: '/v1/agents/deploy', status: 'saudável', latency: '38ms' },
    { method: 'GET', path: '/v1/logistics/orders', status: 'instável', latency: '210ms' },
    { method: 'DELETE', path: '/v1/agents/:id', status: 'saudável', latency: '19ms' },
    { method: 'POST', path: '/v1/webhooks/dispatch', status: 'saudável', latency: '27ms' },
  ];

  const methodColor = {
    GET: 'text-[#0047FF]',
    POST: 'text-[#4ADE80]',
    DELETE: 'text-[#F87171]',
  };

  return (
    <>
      <PanelHeader
        title="Endpoints"
        subtitle="Rotas registradas no gateway de API e seu estado atual."
      />
      <div className="border border-[#232323] rounded-xl overflow-hidden bg-[#0A0A0A]">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#232323] bg-[#111111] text-[#888888] uppercase tracking-wider text-[11px]">
              <th className="text-left px-4 py-3 font-medium">Método</th>
              <th className="text-left px-4 py-3 font-medium">Rota</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Latência</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {endpoints.map((ep, i) => (
              <tr key={i} className="border-b border-[#191919] last:border-0 hover:bg-[#111111]/60">
                <td className={`px-4 py-3 font-semibold ${methodColor[ep.method]}`}>{ep.method}</td>
                <td className="px-4 py-3 text-[#EDEDED]">{ep.path}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      ep.status === 'saudável' ? 'text-[#4ADE80]' : 'text-[#FACC15]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        ep.status === 'saudável' ? 'bg-[#4ADE80]' : 'bg-[#FACC15]'
                      }`}
                    />
                    {ep.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#888888]">{ep.latency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function KeysPanel() {
  const keys = [
    { name: 'core-engine-prod', scope: 'leitura/escrita', created: '2026-02-11', lastUsed: '2 min atrás' },
    { name: 'logistics-adapter', scope: 'somente leitura', created: '2026-03-02', lastUsed: '19 min atrás' },
    { name: 'webhook-dispatcher', scope: 'somente escrita', created: '2026-05-19', lastUsed: '1h atrás' },
  ];

  return (
    <>
      <PanelHeader title="Chaves & Auth" subtitle="Credenciais de acesso emitidas para agentes e serviços." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {keys.map((k, i) => (
          <div key={i} className="border border-[#232323] p-5 rounded-xl bg-[#0A0A0A]">
            <div className="flex items-center justify-between text-[#888888] mb-3">
              <span className="text-xs uppercase tracking-wider truncate">{k.name}</span>
              <KeyRound className="w-4 h-4 text-[#EDEDED] shrink-0" />
            </div>
            <div className="text-sm font-mono text-[#0047FF] mb-3">sk-ant-••••••••{i}f2a</div>
            <div className="text-xs text-[#888888] space-y-1">
              <div>Escopo: <span className="text-[#EDEDED]">{k.scope}</span></div>
              <div>Criada em: <span className="text-[#EDEDED]">{k.created}</span></div>
              <div>Último uso: <span className="text-[#EDEDED]">{k.lastUsed}</span></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function WebhooksPanel() {
  return (
    <>
      <PanelHeader title="Webhooks" subtitle="Endpoints externos notificados em eventos do sistema." />
      <div className="border border-[#232323] rounded-xl overflow-hidden bg-[#0A0A0A]">
        <div className="border-b border-[#232323] px-4 py-3 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Webhook className="w-4 h-4 text-[#888888]" />
            <span className="text-xs font-mono text-[#888888]">3 destinos configurados</span>
          </div>
        </div>
        <div className="divide-y divide-[#191919]">
          {[
            { url: 'https://sap-instance-a.internal/hooks/agent-events', event: 'agent.completed' },
            { url: 'https://ops.antryon.io/hooks/alerts', event: 'system.anomaly' },
            { url: 'https://billing.antryon.io/hooks/usage', event: 'usage.threshold' },
          ].map((w, i) => (
            <div key={i} className="px-4 py-3 flex items-center justify-between text-xs font-mono">
              <span className="text-[#EDEDED] truncate">{w.url}</span>
              <span className="text-[#0047FF] shrink-0 ml-4">{w.event}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function LimitsPanel() {
  const limits = [
    { name: 'core-engine-prod', used: 68 },
    { name: 'logistics-adapter', used: 32 },
    { name: 'webhook-dispatcher', used: 91 },
  ];

  return (
    <>
      <PanelHeader title="Rate Limits" subtitle="Consumo de cota por chave, na janela atual de 60s." />
      <div className="space-y-4">
        {limits.map((l, i) => (
          <div key={i} className="border border-[#232323] p-4 rounded-xl bg-[#0A0A0A]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[#EDEDED] font-mono">{l.name}</span>
              <span className="text-[#888888]">{l.used}% da cota</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#191919] overflow-hidden">
              <div
                className={`h-full rounded-full ${l.used > 80 ? 'bg-[#F87171]' : 'bg-[#0047FF]'}`}
                style={{ width: `${l.used}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function LogsPanel() {
  const logs = [
    { time: '19:43:22', level: 'INFO', msg: '[Core] Inicializando malha de agentes multi-tenant... OK' },
    { time: '19:43:23', level: 'INFO', msg: '[Flow] Conectado ao adaptador do banco de dados de logística (Instância SAP A)' },
    { time: '19:43:25', level: 'SUCCESS', msg: '[Agent-902] Processou um lote de 450 documentos com 99,8% de precisão.' },
    { time: '19:44:01', level: 'WARN', msg: '[Gateway] Limite de tentativas atingido em /v1/logistics/orders' },
    { time: '19:44:09', level: 'INFO', msg: '[Auth] Chave logistics-adapter rotacionada com sucesso' },
  ];

  const levelColor = {
    INFO: 'text-[#0047FF]',
    SUCCESS: 'text-[#EDEDED]',
    WARN: 'text-[#FACC15]',
  };

  return (
    <>
      <PanelHeader title="Logs" subtitle="Stream consolidado de eventos de todos os serviços." />
      <div className="border border-[#232323] rounded-xl overflow-hidden bg-[#0A0A0A]">
        <div className="border-b border-[#232323] px-4 py-3 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-[#888888]" />
            <span className="text-xs font-mono text-[#888888]">antryon-core-engine://live-stream</span>
          </div>
          <span className="text-xs text-[#0047FF] font-mono">LIVE</span>
        </div>
        <div className="p-4 font-mono text-xs space-y-2 text-[#C0C0C0]">
          {logs.map((l, i) => (
            <div key={i} className="flex space-x-3">
              <span className="text-[#555555]">[{l.time}]</span>
              <span className={levelColor[l.level]}>{l.level}</span>
              <span>{l.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const PANELS = {
  overview: OverviewPanel,
  endpoints: EndpointsPanel,
  keys: KeysPanel,
  webhooks: WebhooksPanel,
  limits: LimitsPanel,
  logs: LogsPanel,
};

export default function AntryonDashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState('overview');

  const ActivePanel = PANELS[active];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] font-sans antialiased selection:bg-[#0047FF] selection:text-white flex">
      {/* Barra lateral */}
      <aside
        className={`shrink-0 border-r border-[#232323] bg-[#0A0A0A] flex flex-col transition-[width] duration-200 ease-in-out ${
          collapsed ? 'w-[64px]' : 'w-[220px]'
        }`}
      >
        <div
          className={`h-[57px] border-b border-[#232323] flex items-center ${
            collapsed ? 'justify-center' : 'justify-between'
          } px-3`}
        >
          {!collapsed && (
            <div className="flex items-center space-x-2 min-w-0">
              <div className="w-6 h-6 rounded border border-[#232323] flex items-center justify-center shrink-0">
                <span className="font-bold text-[11px] tracking-tighter">A</span>
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#888888] truncate">Gerenciador de API</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="text-[#888888] hover:text-[#EDEDED] transition-colors shrink-0"
            title={collapsed ? 'Expandir' : 'Recolher'}
          >
            {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              isActive={active === item.id}
              onClick={() => setActive(item.id)}
            />
          ))}
        </nav>

        <div className={`border-t border-[#232323] p-3 ${collapsed ? 'flex justify-center' : ''}`}>
          <span className={`flex items-center gap-1.5 text-[10px] text-[#555555] ${collapsed ? '' : 'font-mono'}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0047FF] animate-pulse" />
            {!collapsed && <span>v2.4.1-core</span>}
          </span>
        </div>
      </aside>

      {/* Coluna principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Barra de navegação superior */}
        <header className="border-b border-[#232323] px-6 py-4 flex items-center justify-between backdrop-blur-md sticky top-0 z-50 bg-[#0A0A0A]/80">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded border border-[#232323] flex items-center justify-center bg-[#0A0A0A]">
              <span className="font-bold text-sm tracking-tighter">A</span>
            </div>
            <span className="font-semibold tracking-wider text-sm uppercase">Antryon Core</span>
          </div>
          <div className="flex items-center space-x-4 text-xs text-[#888888]">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0047FF] animate-pulse"></span>
              <span className="text-[#EDEDED]">Cluster: US-EAST-01</span>
            </span>
            <span className="border-l border-[#232323] pl-4">Latência: 14ms</span>
          </div>
        </header>

        <main className="max-w-7xl w-full mx-auto px-6 py-8">
          <ActivePanel />
        </main>
      </div>
    </div>
  );
}
