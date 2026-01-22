export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

export interface SectionProps {
  id?: string;
  onOpenModal: () => void;
  onNavigate?: (path: string) => void;
}

export interface PageProps {
  onGoBack: () => void;
}

export enum FormStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}