import {Form, Formik, Field, ErrorMessage} from "formik";
import * as Yup from "yup";

const Orders = (props)=>{
    const validationSchema = Yup.object({
        id:Yup.string().required("Please enter a unique ID"),
        foodItem:Yup.string().required('Please enter the order item'),
        cost:Yup.number("Please enter a number").required("Please enter the cost of the dish"),
        table:Yup.number().required('Please enter the table number'),
    })

    const initalValues = {
        id:"",
        foodItem:"",
        cost:"",
        table:""
    }

    const formSubmit = (values, {resetForm})=>{
        props.orderSubmit(values)
        localStorage.setItem(values.id,JSON.stringify(values));
        resetForm();
    }



    return(
        <>
        <h1>Orders</h1>
        <Formik
        initialValues={initalValues}
        validationSchema={validationSchema}
        onSubmit={formSubmit}
        >
            {()=>(
                <Form>
                <div>
                    <label htmlFor="id">Unique ID</label>
                    <Field type="id" id="id" name="id"/>
                    <ErrorMessage
                    name="id"
                    component='p'
                    />
                </div>
                <div>
                    <label htmlFor="foodItem">Food Item</label>
                    <Field type="foodItem" id="foodItem" name="foodItem"/>
                    <ErrorMessage
                    name="foodItem"
                    component='p'
                    />
                </div>
                <div>
                    <label htmlFor="cost">Cost</label>
                    <Field type="cost" id="cost" name="cost"/>
                    <ErrorMessage
                    name="cost"
                    component='p'
                    />
                </div>
                <div>
                    <label htmlFor="table">Table Number</label>
                    <Field as="select" id="table" name="table">
                        <option value="" disabled>Select a table</option>
                        <option value="1">Table 1</option>
                        <option value="2">Table 2</option>
                        <option value="3">Table 3</option>
                    </Field>
                    <ErrorMessage
                    name="table"
                    component='p'
                    />
                </div>
                <button type="submit">Order</button>
            </Form>
            )}
            
        </Formik>
        </>
    )
}

export default Orders;