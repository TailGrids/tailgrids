import { Badge } from "@/components/tailgrids/badge";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  Table,
  TableRow
} from "@/components/tailgrids/table";

const DATA = [
  {
    product: "Laptop",
    price: "$999",
    inStock: 120
  },
  {
    product: "Mouse",
    price: "$29.99",
    inStock: 47
  },
  {
    product: "Keyboard",
    price: "$79.99",
    inStock: 7
  }
];

export default function TableFullBleedPreview() {
  return (
    <div className="w-full">
      <Table className="rounded-none border-x-0">
        <TableHeader>
          <TableRow className="[&>th]:text-title [&>th]:font-semibold">
            <TableHead scope="col">Product</TableHead>
            <TableHead scope="col">Price</TableHead>
            <TableHead scope="col">Stock</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {DATA.map(item => (
            <TableRow key={item.price + item.product} className="text-sm">
              <TableCell
                scope="row"
                className="font-medium text-title whitespace-nowrap"
              >
                {item.product}
              </TableCell>

              <TableCell className="font-semibold text-muted-foreground -tracking-[0.2px] whitespace-nowrap">
                {item.price}
              </TableCell>

              <TableCell>
                <Badge
                  variant={item.inStock < 10 ? "warning" : "success"}
                  leadingIcon={
                    <span
                      className={`size-1.5 rounded-full ${
                        item.inStock < 10 ? "bg-warning" : "bg-success"
                      }`}
                    />
                  }
                >
                  {item.inStock < 10 ? "Low Stock" : "In Stock"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
