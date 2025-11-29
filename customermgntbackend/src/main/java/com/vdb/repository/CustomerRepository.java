package com.vdb.repository;

import com.vdb.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CustomerRepository extends JpaRepository<Customer,Long> {

    Customer findByCustEmailIdAndCustPassword(String custEmailId,String custPassword);

}
