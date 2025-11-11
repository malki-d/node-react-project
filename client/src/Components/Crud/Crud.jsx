import React, { useState, useEffect, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { RadioButton } from 'primereact/radiobutton';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Image } from "primereact/image"
import Axios from 'axios';
import { scrollToTop } from
    "../App/AuthReducer"
import { useDispatch } from "react-redux"

export default function ProductsDemo() {
    let emptyProduct = {
        name: '',
        imageUrl: null,
        desc: '',
        category: null,
        price: 0,
        colors: [],
        sale: 100,
    };
         const dispatch = useDispatch()

    const [products, setProducts] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);
    const token = localStorage.getItem("token")

    const fetchData = async () => {
        const { data } = await Axios.get(`http://localhost:1234/api/products`)
        setProducts(data)
    }
    useEffect(() => {
        dispatch(scrollToTop(0))
        fetchData()
    }, [])

    const formatCurrency = (value) => {
    return value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' });
};

    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false);
    };

    const hideDeleteProductsDialog = () => {
        setDeleteProductsDialog(false);
    };

    const saveProduct = async () => {
        setSubmitted(true);
        console.log(product)

        if (product.name.trim()) {
            let _products = [...products];
            let _product = { ...product };
            console.log(product)
            console.log(_product)

            if (product._id) {
                const index = findIndexById(product._id);
                _products[index] = _product;
                console.log( _product);
                const { data } = await Axios.put('http://localhost:1234/api/products', _product, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })

                fetchData()
                if (data == "no")
                    toast.current.show({ severity: 'error', summary: 'unathorizied', detail: 'Product unUpdated', life: 3000 });
                else toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });

            }
            else {
                const { data } = await Axios.post('http://localhost:1234/api/products', _product, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                fetchData()
                if (data == "no")
                    toast.current.show({ severity: 'error', summary: 'unathorizied', detail: 'Product unUpdated', life: 3000 });
                else {
                    _products.push(_product);
                    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
                }
            }
            setProducts(_products);
            setProductDialog(false);
            setProduct(emptyProduct);
        }
    }

    const editProduct = async (product) => {
        setProduct({ ...product });
        setProductDialog(true);

    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };



    const findIndexById = (id) => {
        let index = -1;

        for (let i = 0; i < products.length; i++) {
            if (products[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };


    const deleteProduct = async () => {
        console.log(product)
        try {
            const { data } = await Axios.delete(`http://localhost:1234/api/products/${product._id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            });
            const _products = products.filter(p => p._id !== product._id);
            setProducts(_products);
            setDeleteProductDialog(false);
            setProduct(emptyProduct);
            if (data === "no")
                toast.current.show({ severity: 'error', summary: 'Product Deleted', life: 3000 });
          else toast.current.show({ severity: 'success', summary: 'Product Deleted', life: 3000 });
        } catch (error) {
            console.error("Failed to delete product:", error);
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Failed to delete product', life: 3000 });
        }
    };

    const onCategoryChange = (e) => {
        let _product = { ...product };

        _product['category']= [e.value];
        setProduct(_product);
    };
    const onImageChange = (e) => {
        let _product = { ...product };

        _product['imageUrl'] = e.target.value;
        setProduct(_product);
    };
    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
            </div>
        );
    };

    const rightToolbarTemplate = () => {
        return <Button label="Export" icon="pi pi-upload" className="p-button-help" onClick={exportCSV} />;
    };

    const imageBodyTemplate = (rowData) => {
        return <img src={`${rowData.imageUrl}`} alt={rowData.imageUrl} className="shadow-2 border-round" style={{ width: '64px' }} />;
    };

    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.price);
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };


    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Manage Products</h4>
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check"  disabled={(!product.category || !product.name ||!product.imageUrl ||!product.price )} onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );


    return (
        <div style={{ width: '100%' }}>
            <Toast ref={toast} />
            <div className="card">
                <Toolbar style={{ width: '100%', display: 'flex', justifyContent: 'center' }} left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

                <DataTable style={{ width: '100%' }} ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                    dataKey="id" paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>
                    <Column field="name" header="Name" sortable style={{ textAlign: 'center', minWidth: '16rem' }}></Column>
                    <Column field="imageUrl" header="Image" body={imageBodyTemplate}></Column>
                    <Column field="price" header="Price" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                    <Column field="category" header="Category" sortable style={{ minWidth: '10rem' }}></Column>

                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                </DataTable>
            </div>

            <Dialog visible={productDialog} style={{ width: '32rem'}} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                {product.imageUrl && <img src={`/${product.imageUrl}`} alt={product.imageUrl} className="product-image block m-auto pb-3" width={200} style={{border:'none'}}/>}
                <div className="field">
                    <label htmlFor="name" className="font-bold">
                        Name
                    </label>
                    <InputText aria-required id="name" value={product.name} onChange={(e) => onInputChange(e, 'name')} autoFocus className={classNames({ 'p-invalid': submitted && !product.name })} />
                    {submitted && !product.name && <small className="p-error">Name is required.</small>}
                </div>
                <div className="field">
                    <label htmlFor="desc" className="font-bold">
                        Description
                    </label>
                    <InputTextarea  aria-required id="desc" value={product.desc} onChange={(e) => onInputChange(e, 'desc')} rows={3} cols={20} />
                </div>

                <div className="field">
                    <label className="mb-3 font-bold">Category</label>
                    <div className="formgrid grid">
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category1" name="category" value="Women" onChange={onCategoryChange} checked={product.category?.[0] === 'Women'} />
                            <label htmlFor="category1">Women</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category2" name="category" value="Men" onChange={onCategoryChange} checked={product.category?.[0] === 'Men'} />
                            <label htmlFor="category2">Men</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="Babies" onChange={onCategoryChange} checked={product.category?.[0] === 'Babies'} />
                            <label htmlFor="category3">Babies</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="category" value="Home" onChange={onCategoryChange} checked={product.category?.[0] === 'Home'} />
                            <label htmlFor="category4">Home</label>
                        </div>
                    </div>
                </div>

                <div  className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">
                            Price
                        </label>
                        <InputNumber aria-required id="price" value={product.price} onValueChange={(e) => onInputNumberChange(e, 'price')} mode="currency" currency="USD" locale="en-US" />
                    </div>


                    <InputText aria-required placeholder='קישור לתמונה'
                        value={imageUrl} onChange={(e) => onImageChange(e)}
                    />
                    <Image width='100' src={imageUrl}></Image>

                </div>
            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && (
                        <span>
                            Are you sure you want to delete <b>{product.name}</b>?
                        </span>
                    )}
                </div>
            </Dialog>
        </div>
    );
}
