import { Button, Flex, Modal, ModalProps } from "antd";
import { ButtonType } from "antd/es/button";

type ActionsModalPropsType = {
  actions?: {
    key: string;
    type: ButtonType;
    text: string;
    click: (payload?: unknown) => void;
  }[];
} & ModalProps;

const ActionsModal: React.FC<ActionsModalPropsType> = ({
  title,
  actions,
  open,
  onOk,
  onCancel,
  children,
}) => {
  const getFooter = () => {
    if (actions && actions?.length > 0) {
      return (
        <Flex justify="flex-end">
          {actions.map((action) => (
            <Button type={action.type} onClick={action.click}>
              {action.text}
            </Button>
          ))}
        </Flex>
      );
    }
    return null;
  };

  return (
    <Modal
      title={title}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      footer={getFooter}
      closable={false}
    >
      {children}
    </Modal>
  );
};

export default ActionsModal;
