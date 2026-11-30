import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow
} from "@/components/tailgrids/core/table";
import { TableRoot as OtherTableRoot } from "@/components/ui/table";

export function Page({ props }: { props: object }) {
  return (
    <div>
      <TableRoot fullBleed>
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
      </TableRoot>
      <TableRoot className="rounded-none">
        <TableBody>
          <TableRow>
            <TableCell>Mouse</TableCell>
          </TableRow>
        </TableBody>
      </TableRoot>
      <TableRoot fullBleed={false}>
        <TableBody>
          <TableRow>
            <TableCell>Keyboard</TableCell>
          </TableRow>
        </TableBody>
      </TableRoot>
      <TableRoot {...props}>
        <TableBody>
          <TableRow>
            <TableCell>Spread</TableCell>
          </TableRow>
        </TableBody>
      </TableRoot>
      <OtherTableRoot>Other library</OtherTableRoot>
    </div>
  );
}
