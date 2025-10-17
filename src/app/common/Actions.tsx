import { Button } from "react-bootstrap";

type ActionType = "view" | "edit" | "delete";

type ActionsProps = {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  actions?: ActionType[]; // default: ["view", "edit", "delete"]
};

export const CommonActions: React.FC<ActionsProps> = ({
  onView,
  onEdit,
  onDelete,
  actions = ["view", "edit", "delete"],
}) => {
  return (
    <div className="flex gap-2">
      {actions.includes("view") && (
        <Button
          size="sm"
          onClick={onView}
          style={{
            background: "transparent",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.25rem",
          }}
        >
          {/* Eye Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="url(#eyeGradient)"
            viewBox="0 0 16 16"
          >
            <defs>
              <linearGradient id="eyeGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4facfe" />
                <stop offset="100%" stopColor="#00f2fe" />
              </linearGradient>
            </defs>
            <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 
              5.5 8 5.5S16 8 16 8zm-8 
              3a3 3 0 1 1 0-6 3 3 0 
              0 1 0 6z"/>
            <path d="M10.5 8a2.5 2.5 0 1 
              1-5 0 2.5 2.5 0 0 1 
              5 0z"/>
          </svg>
        </Button>
      )}

      {actions.includes("edit") && (
        <Button
          size="sm"
          onClick={onEdit}
          style={{
            background: "transparent",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.25rem",
          }}
        >
          {/* Edit Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="url(#editGradient)"
            viewBox="0 0 16 16"
          >
            <defs>
              <linearGradient id="editGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b7f67b" />
                <stop offset="100%" stopColor="#dec34c" />
              </linearGradient>
            </defs>
            <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 
              1.793 14.207 5.5l1.647-1.646a.5.5 
              0 0 0 0-.708zm.646 6.061L9.793 
              2.5 3.293 9H3.5a.5.5 0 0 1 
              .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 
              0 0 1 .5.5v.5h.5a.5.5 0 0 1 
              .5.5v.207zm-7.468 7.468A.5.5 
              0 0 1 6 13.5V13h-.5a.5.5 
              0 0 1-.5-.5V12h-.5a.5.5 
              0 0 1-.5-.5V11h-.5a.5.5 
              0 0 1-.5-.5V10h-.5a.5.5 
              0 0 1-.175-.032l-.179.178a.5.5 
              0 0 0-.11.168l-2 5a.5.5 
              0 0 0 .65.65l5-2a.5.5 
              0 0 0 .168-.11z" />
          </svg>
        </Button>
      )}

      {actions.includes("delete") && (
        <Button
          size="sm"
          onClick={onDelete}
          style={{
            background: "transparent",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.25rem",
          }}
        >
          {/* Trash Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="#dc3545"
            viewBox="0 0 16 16"
          >
            <path d="M11 1.5v1h3.5a.5.5 0 
              1 0 0 1h-.538l-.853 
              10.66A2 2 0 0 1 11.115 
              16h-6.23a2 2 0 0 1-1.994-1.84L2.038 
              3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 
              1.5 0 0 1 6.5 0h3A1.5 1.5 
              0 0 1 11 1.5m-5 
              0v1h4v-1a.5.5 0 0 
              0-.5-.5h-3a.5.5 
              0 0 0-.5.5M4.5 
              5.029l.5 8.5a.5.5 0 1 0 
              .998-.06l-.5-8.5a.5.5 
              0 1 0-.998.06m6.53-.528a.5.5 
              0 0 0-.528.47l-.5 
              8.5a.5.5 0 0 0 
              .998.058l.5-8.5a.5.5 
              0 0 0-.47-.528M8 
              4.5a.5.5 0 0 0-.5.5v8.5a.5.5 
              0 0 0 1 0V5a.5.5 0 
              0 0-.5-.5" />
          </svg>
        </Button>
      )}
    </div>
  );
};
