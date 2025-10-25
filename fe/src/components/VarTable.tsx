import React from "react";

interface Props {
  vars: any;
}

const VarTable: React.FC<Props> = ({ vars }) => {
  return (
    <table border={1} cellPadding={5} style={{ marginTop: 20 }}>
      <thead>
        <tr>
          <th>Confidence Level</th>
          <th>Historical VaR</th>
          <th>Parametric VaR</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(vars).map(([lvl, v]: any) => (
          <tr key={lvl}>
            <td>{lvl}%</td>
            <td>{v.historical_var.toFixed(4)}</td>
            <td>{v.parametric_var.toFixed(4)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VarTable;
