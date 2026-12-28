/** The "how it works" steps for each case study. */
export const flows: Record<string, { title: string; text: string }[]> = {
  'agentic-cicd': [
    { title: 'Something breaks', text: 'A fault is injected into an 11-service online shop running on Kubernetes.' },
    { title: 'Observer diagnoses', text: 'It trims the logs, looks up similar past incidents, and names the likely cause.' },
    { title: 'Reasoner repairs', text: 'It thinks, uses one of 12 tools, reads the result, and repeats until it is satisfied.' },
    { title: 'Recovery is checked', text: 'Every pod must be ready and the shop must load. Otherwise the trial fails.' },
  ],
  receptionist: [
    { title: 'Patient asks', text: '"Can you move me to Thursday afternoon?"' },
    { title: 'Model proposes', text: 'It checks real availability and suggests one exact action.' },
    { title: 'Server waits', text: 'The action is saved, and the patient is asked to confirm it.' },
    { title: 'Database decides', text: 'After a yes, PostgreSQL accepts the booking only if the slot is still free.' },
  ],
};
