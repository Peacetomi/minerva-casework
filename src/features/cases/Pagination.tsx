import { Button } from '../../components/Button';
export function Pagination({ page, totalPages, onPage }: {
    page: number;
    totalPages: number;
    onPage: (p: number) => void;
}) { return <nav className="pagination" aria-label="Case pages"><Button disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button><span>Page {page} of {totalPages}</span><Button disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</Button></nav>; }

