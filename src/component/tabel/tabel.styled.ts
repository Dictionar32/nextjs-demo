import styled from "styled-components";

type RowParity = "even" | "odd";

const rowColorMap: Record<RowParity, string> = {
  even: "#F8FAFB",
  odd:  "#F6F8FA",
};

const columnMap = {
  flex:  { minWidth: "132.57px", grow: 1 },
  fixed: { defaultWidth: "132.57px", grow: 0 },
};

const cellMap = {
  height:     "40px",
  headerBg:   "#ECEFF3",
  iconColor:  "#272835",
};

const getRowColor    = ($index: number) => rowColorMap[$index % 2 === 0 ? "even" : "odd"];
const getColumnWidth = ($width?: number) => $width ? `${$width}px` : columnMap.fixed.defaultWidth;

export interface ColumnProps {
  $width?: number;
  $grow?: boolean;
}

export interface DataCellProps {
  $index: number;
}

export const TableWrapper = styled.div`
  display: flex;
  align-items: flex-start;

  width: 1000px;
  height: 840px;

  flex: none;
  align-self: stretch;
`;

export const Column = styled.div<ColumnProps>`
  display: flex;
  flex-direction: column;
  align-items: center;

  height: 840px;
  flex: none;

  ${({ $grow }) => $grow && `
    width: auto;
    min-width: ${columnMap.flex.minWidth};
    flex-grow: ${columnMap.flex.grow};
  `}

  ${({ $grow, $width }) => !$grow && `
    width: ${getColumnWidth($width)};
    flex-grow: ${columnMap.fixed.grow};
  `}
`;

export const HeaderCell = styled.div`
  display: flex;
  align-items: center;
  padding: 13px 8px;
  gap: 8px;

  height: ${cellMap.height};
  background: ${cellMap.headerBg};

  flex: none;
  align-self: stretch;
`;

export const HeaderCellCenter = styled(HeaderCell)`
  justify-content: center;
  padding: 10px 8px;
  gap: 4px;
`;

export const HeaderText = styled.span`
  font-family: 'PP Neue Montreal', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 16px;
  letter-spacing: 0.02em;
  text-transform: capitalize;
  color: #000000;

  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

// ─── Data Cells ───────────────────────────────────────
export const DataCell = styled.div<DataCellProps>`
  display: flex;
  align-items: center;
  padding: 10px 8px;
  gap: 8px;

  height: ${cellMap.height};
  background: ${({ $index }) => getRowColor($index)};

  flex: none;
  align-self: stretch;
`;

export const DataCellCenter = styled(DataCell)<DataCellProps>`
  justify-content: center;
`;

export const CellText = styled.span`
  font-family: 'PP Neue Montreal', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #000000;

  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const MoreIcon = styled.div`
  width: 20px;
  height: 20px;

  flex: none;

  svg {
    width: 100%;
    height: 100%;
    color: ${cellMap.iconColor};
  }
`;