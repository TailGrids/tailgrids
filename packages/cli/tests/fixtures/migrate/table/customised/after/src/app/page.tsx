import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  Table,
  TableRow
} from "@/components/tailgrids/core/table";
import { Table as OtherTableRoot } from "@/components/ui/table";

export function Page({ props }: { props: object }) {
  return (
    <div>
      <Table fullBleed>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Laptop</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Table className="rounded-none">
        <TableBody>
          <TableRow>
            <TableCell>Mouse</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Table fullBleed={false}>
        <TableBody>
          <TableRow>
            <TableCell>Keyboard</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Table {...props}>
        <TableBody>
          <TableRow>
            <TableCell>Spread</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <OtherTableRoot>Other library</OtherTableRoot>
    </div>
  );
}
