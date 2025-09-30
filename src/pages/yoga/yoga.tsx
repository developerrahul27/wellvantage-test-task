import { Button, Form } from 'react-bootstrap';
import AddIcon from '../../assets/images/add.png';
import TrashIcon from '../../assets/images/delete.png';
import './yoga.css';

const Yoga = () => {
  return (
    <div className="yoga-content">
      <Form className="common-form">
        <Form.Group className="mb-4">
          <Form.Label column sm="3" className="mb-2">
            Yoga
          </Form.Label>

          <div className="d-flex align-item-center justify-content-between yoga-form">
            <div className="d-flex">
              <Form.Select aria-label="Default select example">
                <option>9:00 am</option>
              </Form.Select>
              <span className="mx-4"></span>
              <Form.Select aria-label="Default select example">
                <option>10:00 am</option>
              </Form.Select>
              <Button>
                <img src={TrashIcon} alt="Image" />
              </Button>
            </div>

            <Button>
              <img src={AddIcon} alt="Image" />
            </Button>
          </div>
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label column sm="3" className="mb-3">
            Zumba
          </Form.Label>

          <div className="d-flex align-item-center justify-content-between yoga-form">
            <div className="d-flex">
              <Form.Select aria-label="Default select example">
                <option>9:00 am</option>
              </Form.Select>
              <span className="mx-4"></span>
              <Form.Select aria-label="Default select example">
                <option>10:00 am</option>
              </Form.Select>
              <Button>
                <img src={TrashIcon} alt="Image" />
              </Button>
            </div>

            <Button>
              <img src={AddIcon} alt="Image" />
            </Button>
          </div>
        </Form.Group>

        <div className="text-left pt-5 mt-5 ms-5 ps-5">
          {' '}
          <Button className="btn-green ms-5">Update</Button>
        </div>
      </Form>
    </div>
  );
};

export default Yoga;
