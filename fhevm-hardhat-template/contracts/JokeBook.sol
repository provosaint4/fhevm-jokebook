// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, externalEuint32} from "@fhevm/solidity/lib/FHE.sol";
import {SepoliaConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title FHEVM Joke Book Contract
/// @author Zama FHEVM Template
/// @notice A joke book DApp showcasing FHEVM encrypted voting and ranking
contract JokeBook is SepoliaConfig {
    struct Joke {
        string content;           // 笑话内容
        address author;           // 作者地址
        euint32 likes;            // 加密的点赞数
        uint256 createdAt;        // 创建时间
        bool exists;              // 是否存在
    }

    // 笑话存储
    mapping(uint256 => Joke) private _jokes;
    uint256 private _jokeCount;

    // 用户对笑话的点赞记录 (user => jokeId => hasLiked)
    mapping(address => mapping(uint256 => bool)) private _userLikes;

    // 事件
    event JokeAdded(uint256 indexed jokeId, address indexed author, string content);
    event JokeLiked(uint256 indexed jokeId, address indexed liker);

    /// @notice 添加新笑话
    /// @param content 笑话内容（限制长度避免gas成本过高）
    function addJoke(string calldata content) external {
        require(bytes(content).length > 0, "Joke content cannot be empty");
        require(bytes(content).length <= 500, "Joke content too long (max 500 chars)");

        uint256 jokeId = _jokeCount++;

        _jokes[jokeId] = Joke({
            content: content,
            author: msg.sender,
            likes: FHE.asEuint32(0),  // 初始化为0
            createdAt: block.timestamp,
            exists: true
        });

        // 设置ACL权限
        FHE.allowThis(_jokes[jokeId].likes);
        FHE.allow(_jokes[jokeId].likes, msg.sender);

        emit JokeAdded(jokeId, msg.sender, content);
    }

    /// @notice 为笑话点赞
    /// @param jokeId 笑话ID
    function likeJoke(uint256 jokeId) external {
        require(_jokes[jokeId].exists, "Joke does not exist");
        require(!_userLikes[msg.sender][jokeId], "Already liked this joke");

        // 标记用户已点赞
        _userLikes[msg.sender][jokeId] = true;

        // 使用FHE.add增加点赞数（这里直接加1，因为是公开操作）
        _jokes[jokeId].likes = FHE.add(_jokes[jokeId].likes, FHE.asEuint32(1));

        // 重新设置ACL权限
        FHE.allowThis(_jokes[jokeId].likes);
        FHE.allow(_jokes[jokeId].likes, msg.sender);

        emit JokeLiked(jokeId, msg.sender);
    }

    /// @notice 获取笑话信息
    /// @param jokeId 笑话ID
    /// @return content 笑话内容
    /// @return author 作者地址
    /// @return likes 加密的点赞数
    /// @return createdAt 创建时间
    function getJoke(uint256 jokeId) external view returns (
        string memory content,
        address author,
        euint32 likes,
        uint256 createdAt
    ) {
        require(_jokes[jokeId].exists, "Joke does not exist");

        Joke storage joke = _jokes[jokeId];
        return (joke.content, joke.author, joke.likes, joke.createdAt);
    }

    /// @notice 获取笑话总数
    /// @return 笑话总数
    function getJokeCount() external view returns (uint256) {
        return _jokeCount;
    }

    /// @notice 检查用户是否已点赞
    /// @param user 用户地址
    /// @param jokeId 笑话ID
    /// @return 是否已点赞
    function hasUserLiked(address user, uint256 jokeId) external view returns (bool) {
        return _userLikes[user][jokeId];
    }

    /// @notice 批量获取笑话ID列表（用于前端分页）
    /// @param startIndex 开始索引
    /// @param count 返回数量
    /// @return jokeIds 笑话ID数组
    function getJokeIds(uint256 startIndex, uint256 count) external view returns (uint256[] memory) {
        require(startIndex < _jokeCount, "Start index out of bounds");

        uint256 actualCount = count;
        if (startIndex + count > _jokeCount) {
            actualCount = _jokeCount - startIndex;
        }

        uint256[] memory jokeIds = new uint256[](actualCount);
        for (uint256 i = 0; i < actualCount; i++) {
            jokeIds[i] = startIndex + i;
        }

        return jokeIds;
    }
}
