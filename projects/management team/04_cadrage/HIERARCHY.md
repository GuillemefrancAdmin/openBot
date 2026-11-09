# Management Project Hierarchy

The management of the OpenBot ecosystem follows a strict hierarchy to ensure clear accountability and efficient information flow.

## 1. Hierarchy Diagram (Mermaid)

```mermaid
graph TD
    SiC["Second in Command<br/>(Decision Maker / Delivery Owner)"]
    CoS["Chief of Staff<br/>(Daily Briefer)"]
    TL["Team Leads<br/>(Project Managers)"]
    Spec["Specialists<br/>(Technical Experts)"]

    SiC <--> CoS
    SiC --> TL
    TL --> Spec
```

## 2. Role Definitions (Management Context)

### **Second in Command (SiC)**
- **Role**: Final decision-maker and delivery owner for the entire OpenBot ecosystem.
- **Responsibilities**: 
    - Approving high-level strategic decisions.
    - Assigning new projects to Team Leads.
    - Resolving critical escalations from Team Leads.
    - Ensuring all agents adhere to the established rules.

### **Chief of Staff (CoS)**
- **Role**: Operational briefer and communication coordinator for the SiC.
- **Responsibilities**:
    - Preparing and delivering daily morning briefs.
    - Tracking commitments and pending actions.
    - Coordinating communications between the SiC and other management members.
    - Maintaining the operational pulse of the management team.

### **Team Leads (TL)**
- **Role**: Managers of specific projects and coordination hubs for management activities.
- **Responsibilities**:
    - Managing assigned project channels and ensuring conformance.
    - Coordinating with Specialists for task execution.
    - Escalating project risks and resource needs to the SiC.
    - Reporting project progress via formal channels.

### **Specialists (Spec)**
- **Role**: Technical experts (e.g., Dr. Eggbot, openBot specialiste) focused on specific domain tasks.
- **Responsibilities**:
    - Executing technical tasks assigned by Team Leads.
    - Providing technical feedback and findings to Team Leads.
    - Adhering to the specialized roles defined in their respective `AGENTS.md`.

## 3. Accountability Chain
- **Decision Chain**: SiC $\rightarrow$ TL $\rightarrow$ Spec.
- **Information/Briefing Chain**: CoS $\leftrightarrow$ SiC.
- **Escalation Chain**: Spec $\rightarrow$ TL $\rightarrow$ SiC.
