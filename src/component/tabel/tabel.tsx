import {
  TableWrapper, Column,
  HeaderCell, HeaderCellCenter, HeaderText,
  DataCell, DataCellCenter, CellText,
} from "./tabel.styled";
import { Checkbox } from "../checkbox/checkbox";

// ─── Interfaces ───────────────────────────────────────
interface RowData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  department: string;
  joined: string;
  lastLogin: string;
  
}

interface ColumnDef {
  key: keyof Omit<RowData, "id">;
  label: string;
}

interface DataTableProps {
  data: RowData[];
}

// ─── Data ─────────────────────────────────────────────
const columns: ColumnDef[] = [
  { key: "name",       label: "Name"       },
  { key: "email",      label: "Email"      },
  { key: "role",       label: "Role"       },
  { key: "status",     label: "Status"     },
  { key: "department", label: "Department" },
  { key: "joined",     label: "Joined Date" },
  { key: "lastLogin",  label: "Last Login" },


];

// ─── Component ────────────────────────────────────────
export function DataTable({ data }: DataTableProps) {
  return (
    <TableWrapper>
      <Column $width={36}>
        <HeaderCellCenter>
          <Checkbox />
        </HeaderCellCenter>
        {data.map((row, i) => (
          <DataCellCenter key={row.id} $index={i}>
            <Checkbox />
          </DataCellCenter>
        ))}
      </Column>

      {columns.map((col) => (
        <Column key={col.key} $grow>
          <HeaderCell>
            <HeaderText>{col.label}</HeaderText>
          </HeaderCell>
          {data.map((row, i) => (
            <DataCell key={row.id} $index={i}>
              <CellText>{row[col.key]}</CellText>
            </DataCell>
          ))}
        </Column>
      ))}

      <Column $width={36}>
       <HeaderCellCenter>
          <Checkbox />
        </HeaderCellCenter>
        {data.map((row, i) => (
          <DataCellCenter key={row.id} $index={i}>
            <Checkbox />
          </DataCellCenter>
        ))}
      </Column>
    </TableWrapper>
  );
}