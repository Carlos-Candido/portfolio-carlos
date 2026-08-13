import {
  Activity,
  Bell,
  Car,
  CircleDollarSign,
  ClipboardList,
  Files,
  Landmark,
  Package,
  Search,
  Stethoscope,
  Users,
  Wrench,
} from "lucide-react";

import { projectVisuals, type ProjectVisual } from "@/types/portfolio";

type ProjectMockupProps = Readonly<{
  label: string;
  visual: ProjectVisual;
}>;

const MockupChrome = ({ title }: Readonly<{ title: string }>) => (
  <div className="mockup-chrome">
    <div aria-hidden="true" className="mockup-dots">
      <span />
      <span />
      <span />
    </div>
    <p>{title}</p>
    <Bell aria-hidden="true" size={14} />
  </div>
);

const WorkshopMockup = () => (
  <div className="mockup-app mockup-workshop">
    <MockupChrome title="Visão geral da oficina" />
    <div className="mockup-body">
      <aside className="mockup-sidebar" aria-hidden="true">
        <strong>SI</strong>
        <Wrench />
        <Car />
        <Users />
        <Package />
      </aside>
      <div className="mockup-content">
        <div className="mockup-toolbar">
          <div>
            <small>Operação</small>
            <strong>Ordens de serviço</strong>
          </div>
          <span>+ Nova ordem</span>
        </div>
        <div className="metric-row" aria-hidden="true">
          <div><small>Em análise</small><strong>08</strong></div>
          <div><small>Em serviço</small><strong>12</strong></div>
          <div><small>Concluídas</small><strong>24</strong></div>
        </div>
        <div className="mock-table" aria-hidden="true">
          <div className="mock-table-head"><span>OS</span><span>Veículo</span><span>Status</span></div>
          <div><span>#1048</span><span>Honda Civic</span><i>Em serviço</i></div>
          <div><span>#1047</span><span>Ford Ka</span><i>Orçamento</i></div>
          <div><span>#1046</span><span>Fiat Argo</span><i>Finalizada</i></div>
        </div>
      </div>
    </div>
  </div>
);

const HospitalMockup = () => (
  <div className="mockup-app mockup-hospital">
    <MockupChrome title="Central clínica" />
    <div className="hospital-layout">
      <div className="patient-column">
        <div className="mock-search" aria-hidden="true">
          <Search size={13} />
          Buscar paciente
        </div>
        {["Ana Martins", "João Almeida", "Marina Costa"].map((name, index) => (
          <div className="patient-row" key={name}>
            <span>{name.slice(0, 1)}</span>
            <p><strong>{name}</strong><small>Prontuário 0{index + 1}82</small></p>
          </div>
        ))}
      </div>
      <div className="patient-record">
        <div className="record-heading">
          <div><small>Paciente</small><strong>Ana Martins</strong></div>
          <span>Em atendimento</span>
        </div>
        <div className="record-metrics" aria-hidden="true">
          <div><Activity /><small>Sinais vitais</small><strong>Estáveis</strong></div>
          <div><Stethoscope /><small>Prescrições</small><strong>03 ativas</strong></div>
          <div><CircleDollarSign /><small>Faturamento</small><strong>BillingService</strong></div>
        </div>
        <div className="record-timeline" aria-hidden="true">
          <span /><p><strong>Exame solicitado</strong><small>Laboratório · hoje</small></p>
          <span /><p><strong>Internação registrada</strong><small>Clínica médica</small></p>
        </div>
      </div>
    </div>
  </div>
);

const CivicMockup = () => (
  <div className="mockup-app mockup-civic">
    <MockupChrome title="Painel municipal" />
    <div className="civic-header">
      <div className="civic-symbol"><Landmark aria-hidden="true" /></div>
      <div><small>Administração pública</small><strong>Processos municipais</strong></div>
      <div className="mock-search" aria-hidden="true"><Search size={13} />Buscar processo</div>
    </div>
    <div className="civic-grid">
      <div className="process-panel">
        <p><Files aria-hidden="true" size={16} /> Processos recentes</p>
        <div><span>ADM-2024-0142</span><i>Em análise</i></div>
        <div><span>FIN-2024-0138</span><i>Aprovado</i></div>
        <div><span>ADM-2024-0131</span><i>Revisão</i></div>
      </div>
      <div className="civic-side">
        <div><ClipboardList aria-hidden="true" /><small>Administrativos</small><strong>Organização</strong></div>
        <div><CircleDollarSign aria-hidden="true" /><small>Financeiros</small><strong>Controle</strong></div>
      </div>
    </div>
  </div>
);

export const ProjectMockup = ({ label, visual }: ProjectMockupProps) => (
  <figure aria-label={`Representação visual do projeto ${label}`} className="project-mockup">
    {visual === projectVisuals.workshop ? <WorkshopMockup /> : null}
    {visual === projectVisuals.hospital ? <HospitalMockup /> : null}
    {visual === projectVisuals.civic ? <CivicMockup /> : null}
  </figure>
);
