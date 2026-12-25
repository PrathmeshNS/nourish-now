package com.pscode.nourish_now.service;

import com.pscode.nourish_now.entity.History;
import com.pscode.nourish_now.entity.Users;
import com.pscode.nourish_now.enums.UserRole;
import com.pscode.nourish_now.repository.HistoryRepository;
import com.pscode.nourish_now.utility.SystemDateTimeProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HistoryService {

    @Autowired
    private HistoryRepository repository;

    @Autowired
    private UserService userService;

    public History findByHistoryId(Long hId, Authentication authentication) {
        History history = repository.findByHId(hId);
        if (history == null) {
            return null;
        }
        Users current = userService.fetchByUsername(authentication.getName());
        if (current == null) {
            return null;
        }
        if (current.getRole().equals(UserRole.ADMIN)
                || history.getHotelUsers().getId().equals(current.getId())
                || history.getNgoUsers().getId().equals(current.getId())) {
            return history;
        }
        return null;
    }

    private Users findUserById(Long id) {
        return userService.findUserById(id);
    }

    public History saveHistory(History history) {
        String dataTime = SystemDateTimeProvider.returnDateTime();
        history.setDate(dataTime.substring(0, 10));
        history.setTime(dataTime.substring(11));
        Users hotelUsers = findUserById(history.getHotelUsers().getId());
        Users ngoUsers = findUserById(history.getNgoUsers().getId());
        if ((hotelUsers.getRole().equals(UserRole.HOTEL)) &&
                (ngoUsers.getRole().equals(UserRole.NGO))) {
            return repository.save(history);
        }
        return null;
    }

    public List<History> getAllHistory() {
        return repository.findAll();
    }

    public List<History> getHistoryByHotelId(Long id, Authentication authentication) {
        Users current = userService.fetchByUsername(authentication.getName());
        if (current == null
                || (!current.getRole().equals(UserRole.ADMIN) && !current.getId().equals(id))) {
            return List.of();
        }
        return repository.findAll().stream()
                .filter(history -> history.getHotelUsers().getId().equals(id))
                .collect(Collectors.toList());
    }

    public List<History> getHistoryByNgoId(Long id, Authentication authentication) {
        Users current = userService.fetchByUsername(authentication.getName());
        if (current == null
                || (!current.getRole().equals(UserRole.ADMIN) && !current.getId().equals(id))) {
            return List.of();
        }
        return repository.findAll().stream()
                .filter(history -> history.getNgoUsers().getId().equals(id))
                .collect(Collectors.toList());
    }
}
